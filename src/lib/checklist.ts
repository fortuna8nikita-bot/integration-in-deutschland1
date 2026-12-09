export function checklistCount(docIds: readonly string[], checked: Record<string, boolean>, serviceId: string): { done: number; total: number } {
  const total = docIds.length;
  const done = docIds.filter((id) => checked[`${serviceId}:${id}`] === true).length;
  return { done, total };
}
