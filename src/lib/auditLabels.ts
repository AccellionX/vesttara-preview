const ACTION_LABELS: Record<string, string> = {
  access_request_created: "Access requested",
  access_request_approved: "Access approved",
  access_request_declined: "Access declined",
  interest_status_changed: "Interest status updated",
  watchlist_added: "Added to watchlist",
  watchlist_removed: "Removed from watchlist",
  document_opened: "Document opened",
  data_room_question_asked: "Data room question asked",
  crm_send_simulated: "CRM send logged",
  intelligence_introduction_approved: "Introduction approved",
};

export function plainAuditAction(action: string): string {
  return ACTION_LABELS[action] ?? action.replace(/_/g, " ");
}

export function cleanAuditDetail(detail: string): string {
  return detail
    .replace(/\bar-[a-z0-9-]+\b/gi, "the request")
    .replace(/\bst-[a-z0-9-]+\b/gi, "the strategy")
    .replace(/\bal-[a-z0-9-]+\b/gi, "the allocator");
}
