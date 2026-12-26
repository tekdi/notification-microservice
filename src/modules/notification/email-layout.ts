/**
 * A tenant's email header and footer are ordinary templates: context EMAIL_LAYOUT, keys `<tenant_code>_header`
 * and `<tenant_code>_footer`, type email. A tenant without them gets its emails unchanged, as do callers that
 * send no tenant_code.
 */
export const EMAIL_LAYOUT_CONTEXT = 'EMAIL_LAYOUT';

export async function applyEmailLayout(
    body: string,
    tenantCode: string | undefined,
    actions: { findOne(options: any): Promise<any> },
    templates: { findOne(options: any): Promise<any> },
): Promise<string> {
    if (!tenantCode) return body;

    const part = async (name: 'header' | 'footer'): Promise<string> => {
        const action = await actions.findOne({
            where: { context: EMAIL_LAYOUT_CONTEXT, key: `${tenantCode}_${name}`, status: 'published' },
        });
        if (!action) return '';
        const template = await templates.findOne({
            where: { actionId: action.actionId, type: 'email', status: 'published' },
        });
        return template?.body || '';
    };

    const [header, footer] = await Promise.all([part('header'), part('footer')]);
    return header + body + footer;
}
