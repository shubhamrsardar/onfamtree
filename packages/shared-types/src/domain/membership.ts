export type MembershipRole = "owner" | "admin" | "member";

export interface Membership {
    id: string;
    treeId: string;
    memberId: string;
    role: MembershipRole;
    joinedAt: string;
}