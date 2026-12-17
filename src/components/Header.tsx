import { Fragment } from "react";
import { nav } from "../data/site";

/** Former _includes/header.html */
export default function Header({ pageTitle }: { pageTitle: string }) {
  return (
    <nav className="nav">
      <ul className="nav__list link-list">
        {nav.map((item) => (
          <Fragment key={item.url}>
            {" "}
            <li className="link-list__item">
              {" "}
              <a
                className={item.title === pageTitle ? "nav__link text--nav nav__link--active js-transition-link" : "nav__link text--nav js-transition-link"}
                href={item.url}
              >
                {item.title}
              </a>{" "}
            </li>{" "}
          </Fragment>
        ))}
      </ul>
    </nav>
  );
}
