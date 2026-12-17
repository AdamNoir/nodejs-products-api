
import { compareSync, genSalt, hashSync } from 'bcryptjs';

export const bcryptAdapter = {

    hash: async (password: string) => {
        const salt = await genSalt();
        return hashSync(password, salt);
    },

    compare: (password: string, hashed: string) => {
        return compareSync(password, hashed);
    }
}