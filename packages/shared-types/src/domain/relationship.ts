
export type RelationshipType = "parent-child" | "partner";

export interface Relationship {
    id: string;
    treeId: string;
    type: RelationshipType;

    /**
     * For parent-child: the parent.
     * For partner: one partner.
     */
    memberId: string;

    /**
     * For parent-child: the child.
     * For partner: the other partner.
     */
    relatedMemberId: string;

    createdAt: string;
}
