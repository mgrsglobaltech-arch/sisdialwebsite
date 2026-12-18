import { Children, cloneElement, isValidElement, type ElementType, type ReactElement, type ReactNode } from "react";

/** Wraps each word in <span class="w"><span>…</span></span> on the server, for the word-by-word headline reveal. */
function split(node: ReactNode): ReactNode {
  return Children.map(node, child => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).filter(Boolean).map((part, i) => (/^\s+$/.test(part) ? " " : <span className="w" key={i}><span>{part}</span></span>));
    }
    if (isValidElement<{ children?: ReactNode; className?: string }>(child) && child.type !== "br" && child.props.className !== "ph") {
      return cloneElement(child as ReactElement<{ children?: ReactNode }>, undefined, split(child.props.children));
    }
    return child;
  });
}

export function Split({ as: Tag = "h2", children, ...rest }: { as?: ElementType; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return <Tag {...rest} className={["split", rest.className].filter(Boolean).join(" ")}>{split(children)}</Tag>;
}
