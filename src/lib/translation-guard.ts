/**
 * Browser translators (Google Translate, Edge, Safari extensions) replace text
 * nodes with their own elements. React then tries to remove or insert next to a
 * node that has moved, which throws and blanks the page. These wrappers turn
 * that case into a no-op / append instead. See facebook/react#11538.
 */
export function installTranslationGuard() {
  if (typeof Node === "undefined") return;

  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };

  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, reference: Node | null): T {
    if (reference && reference.parentNode !== this) return insertBefore.call(this, node, null) as T;
    return insertBefore.call(this, node, reference) as T;
  };
}
