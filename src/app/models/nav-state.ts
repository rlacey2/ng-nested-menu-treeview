/*
Shared selection state object

This object is passed through every recursive level.
*/

export interface NavState {
  selectedIds: Set<string>;
}
