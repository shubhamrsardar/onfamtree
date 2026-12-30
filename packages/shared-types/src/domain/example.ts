
import type { Tree } from "./tree.js";
import type { Member } from "./member.js";
import type { Membership } from "./membership.js";
import type { Relationship } from "./relationship.js";

export const exampleTree: Tree = {
    id: "tree-1",
    name: "Sardar Family",
    createdByMemberId: "member-1",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
};

export const exampleMembers: Member[] = [
    {
        id: "member-1",
        name: "Amit Sardar",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
    },
    {
        id: "member-2",
        name: "Priya Sardar",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
    },
];

export const exampleMemberships: Membership[] = [
    {
        id: "membership-1",
        treeId: "tree-1",
        memberId: "member-1",
        role: "owner",
        joinedAt: "2026-01-01T00:00:00.000Z",
    },
    {
        id: "membership-2",
        treeId: "tree-1",
        memberId: "member-2",
        role: "member",
        joinedAt: "2026-01-01T00:00:00.000Z",
    },
];

export const exampleRelationships: Relationship[] = [
    {
        id: "relationship-1",
        treeId: "tree-1",
        type: "parent-child",
        memberId: "member-1",
        relatedMemberId: "member-2",
        createdAt: "2026-01-01T00:00:00.000Z",
    },
];
