export type ConversationMessage = {
  readonly id: string
  readonly kind: 'selected-inspiration'
  readonly boardId: string
  readonly pinId: string
}
