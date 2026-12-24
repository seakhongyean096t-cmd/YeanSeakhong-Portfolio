// One button component for everything. If you pass `href` it renders a link, otherwise a button.
export default function Button({ href, variant = "primary", icon: Icon, children, ...rest }) {
  const className = `btn btn-${variant}`;
  const content = (<>{Icon && <Icon size={18} aria-hidden="true" />}<span>{children}</span></>);
  if (href) {
    const external = href.startsWith("http");
    return (
      <a className={className} href={href}
         {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return <button className={className} {...rest}>{content}</button>;
}
