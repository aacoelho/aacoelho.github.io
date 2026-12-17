import RawHtml from "./RawHtml";

type Props = { url: string; title: string; img: string; type: string };

/** Former _includes/project_avatar.html */
export default function ProjectCard({ url, title, img, type }: Props) {
  return (
    <div className="work-item section-list__item">
      <a href={url} className="work-item__link js-transition-link">
        <h3 className="work-item__title text--display-m">{title}</h3>{" "}
        <img src={`/assets/${img}`} alt="image avatar" className="work-item__img section-list__img" />{" "}
        <RawHtml as="p" className="work-item__type text--xl" html={type} />
      </a>
    </div>
  );
}
