#!/usr/bin/env node
// MCP server over stdio (newline-delimited JSON-RPC) with no dependencies, so the
// plugin works without `npm install`. It reads the AirUI packages installed in the
// project where Claude Code runs.
import { createInterface } from 'node:readline'
import { pathToFileURL } from 'node:url'
import { tools } from './tools.mjs'

const SERVER_INFO = { name: 'airui-local', version: '0.1.0' }
const DEFAULT_PROTOCOL = '2025-03-26'

const toText = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })

const callTool = async (params, ctx) => {
    const tool = tools.find((item) => item.name === params?.name)
    if (!tool) return { ...toText(`Unknown tool "${params?.name}".`), isError: true }

    try {
        return toText(await tool.handler(params.arguments ?? {}, ctx))
    } catch (error) {
        return { ...toText(error instanceof Error ? error.message : String(error)), isError: true }
    }
}

// Returns the JSON-RPC response for a request, or null for notifications.
export const handleMessage = async (message, ctx = { cwd: process.cwd() }) => {
    const { id, method, params } = message
    if (id === undefined) return null

    const reply = (result) => ({ jsonrpc: '2.0', id, result })

    switch (method) {
        case 'initialize':
            return reply({
                protocolVersion: params?.protocolVersion ?? DEFAULT_PROTOCOL,
                capabilities: { tools: {} },
                serverInfo: SERVER_INFO,
            })
        case 'ping':
            return reply({})
        case 'tools/list':
            return reply({ tools: tools.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) })
        case 'tools/call':
            return reply(await callTool(params, ctx))
        default:
            return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }
    }
}

const main = () => {
    const lines = createInterface({ input: process.stdin })

    lines.on('line', async (line) => {
        if (!line.trim()) return

        let message
        try {
            message = JSON.parse(line)
        } catch {
            process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })}\n`)
            return
        }

        const response = await handleMessage(message)
        if (response) process.stdout.write(`${JSON.stringify(response)}\n`)
    })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()
