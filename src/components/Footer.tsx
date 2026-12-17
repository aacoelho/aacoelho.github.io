import { Fragment } from "react";
import Arrow from "./Arrow";
import SocialLink from "./SocialLink";
import { site, social } from "../data/site";

type Props = {
  /** Set on project pages: the "See next project" target */
  nextProject?: { title: string; url: string };
};

/** Former _includes/footer.html (the stylesheet/script tags live in BaseLayout.astro) */
export default function Footer({ nextProject }: Props) {
  return (
    <footer className="footer">
      <div className="footer__action">
        <h2 className="footer__title text--display-l">{nextProject ? "See next project:" : "Contact me:"}</h2>{" "}
        {nextProject ? (
          <a href={nextProject.url} className="footer__link js-transition-link text--display-l text--link">
            {nextProject.title}
          </a>
        ) : (
          <>
            <a href={`mailto:${site.email}?subject=feedback`} className="footer__link text--display-l text--link">
              {site.email}
            </a>{" "}
            <ul className="footer__social link-list">
              {social.map((s) => (
                <Fragment key={s.url}>
                  {" "}
                  <SocialLink name={s.name} url={s.url} />{" "}
                </Fragment>
              ))}
            </ul>
          </>
        )}
      </div>{" "}
      <div className="footer__arrow">
        <Arrow />
      </div>
    </footer>
  );
}
