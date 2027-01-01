export default function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a className="logo" href={href} aria-label="Ismail Ahmad — back to top">
      <span className="logo-brackets" aria-hidden="true">
        <span>{"<"}</span>
        <span>{">"}</span>
      </span>
      ~/<b>ismail</b>
      <span className="logo-caret" aria-hidden="true"></span>
    </a>
  );
}