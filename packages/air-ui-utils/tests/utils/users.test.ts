import { generateUsername, getUserDisplayName } from '../../utils/users'

describe('generateUsername', () => {
    it('lowercases, strips spaces from last names and appends 4 digits', () => {
        expect(generateUsername('  Ada ', ' Love Lace ')).toMatch(/^ada\.lovelace\d{4}$/)
    })
})

describe('getUserDisplayName', () => {
    it('uses the first name and the first last name only', () => {
        expect(getUserDisplayName('Ada', 'Lovelace King')).toBe('Ada Lovelace')
    })

    it('falls back to "Test User" when a part is missing', () => {
        expect(getUserDisplayName('Ada')).toBe('Test User')
        expect(getUserDisplayName(null, 'Lovelace')).toBe('Test User')
        expect(getUserDisplayName('', '')).toBe('Test User')
    })
})
