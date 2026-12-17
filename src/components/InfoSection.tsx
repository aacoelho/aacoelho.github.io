import RawHtml from "./RawHtml";

export type InfoSectionData = {
  tag: string;
  title?: string | null;
  item: { subtitle?: string | null; text: { line: string }[]; link?: string | null }[];
};

/** Former _includes/info_group.html */
export default function InfoSection({ group }: { group?: InfoSectionData | null }) {
  // Jekyll rendered the wrapper even when the group was missing (class ends in "-").
  return (
    <div className={`more-info__group more-info__group--${group?.tag ?? ""}`}>
      {group?.title ? <h3 className="more-info__group-title text--display-m">{group.title}</h3> : null}
      {group?.item.map((item, i) => (
        <div className="more-info__item" key={i}>
          {item.subtitle ? <h4 className="more-info__subtitle text--display-s">{item.subtitle}</h4> : null}
          <ul className="more-info__list">
            {item.text.map((t, j) => (
              <RawHtml as="li" className="more-info__line text--m" html={` ${t.line} `} key={j} />
            ))}
          </ul>
          {item.link ? (
            <a target="_blank" className="more-info__link text--m text--link" href={item.link}>
              Open
            </a>
          ) : null}
        </div>
      ))}
    </div>
  );
}
