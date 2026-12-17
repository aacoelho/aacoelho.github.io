/** Former _includes/social.html */
export default function SocialLink({ name, url }: { name: string; url: string }) {
  return (
    <li className="link-list__item">
      {" "}
      <a target="_blank" className="footer__social-link text--nav" href={url}>
        {name}
      </a>{" "}
    </li>
  );
}
