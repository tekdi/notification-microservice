import { applyEmailLayout } from './email-layout';

const actions = {
    findOne: async ({ where }) => (where.key.startsWith('brac_') ? { actionId: where.key } : null),
};
const templates = { findOne: async ({ where }) => ({ body: `[${where.actionId}]` }) };

describe('applyEmailLayout', () => {
    it("wraps the body in the tenant's header and footer", async () => {
        expect(await applyEmailLayout('hello', 'brac', actions, templates)).toBe('[brac_header]hello[brac_footer]');
    });

    it('leaves the body alone without a tenant or a layout', async () => {
        expect(await applyEmailLayout('hello', undefined, actions, templates)).toBe('hello');
        expect(await applyEmailLayout('hello', 'other', actions, templates)).toBe('hello');
    });
});
