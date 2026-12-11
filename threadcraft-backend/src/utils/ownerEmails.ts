export function getOwnerEmails(): string[] {
    const raw = process.env.OWNER_EMAILS || '';
    return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

}

export function isOwnerEmail(email: string): boolean {
    return getOwnerEmails().includes(email.trim().toLowerCase());
}