/** @jsxRuntime classic */
/** @jsx jsx */
import { ReactNode } from 'react';
type Alignment = 'start' | 'end';
export interface TagGroupProps {
    /**
     * Whether the tags should be left-aligned or right-aligned.
     */
    alignment?: Alignment;
    /**
     * Tags to render within the tag group.
     */
    children: ReactNode;
}
/**
 * __Tag group__
 *
 * A tag group controls the layout and alignment for a collection of tags.
 *
 * - [Examples](https://atlassian.design/components/tag-group/examples)
 * - [Code](https://atlassian.design/components/tag-group/code)
 * - [Usage](https://atlassian.design/components/tag-group/usage)
 */
declare const TagGroup: import("react").ForwardRefExoticComponent<TagGroupProps & import("react").RefAttributes<any>>;
export default TagGroup;
