
/**
 * Domain constraints for Onfamtree family relationships.
 *
 * These rules describe the expected behavior of the domain model.
 * Runtime enforcement will be implemented in the tree engine.
 */

export const RELATIONSHIP_CONSTRAINTS = {
    /** Both members must belong to the relationship's tree. */
    requireMembersInSameTree: true,

    /** A member cannot be related to themselves. */
    preventSelfRelationships: true,

    /** The same relationship cannot be stored more than once. */
    preventDuplicateRelationships: true,

    /** Partner relationships are undirected. */
    partnerRelationshipsAreUndirected: true,

    /** Parent-child relationships are directed from parent to child. */
    parentChildRelationshipsAreDirected: true,

    /** Parent-child relationships must not form ancestry cycles. */
    preventAncestryCycles: true,

    /** Siblings are derived from shared parents. */
    deriveSiblingsFromSharedParents: true,

    /** The model permits more than two parents per child. */
    allowMultipleParents: true,

    /** The model permits multiple partner relationships. */
    allowMultiplePartners: true,
} as const;
