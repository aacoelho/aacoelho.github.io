import RawHtml from "./RawHtml";

export type GalleryItemData = { img?: string | null; src?: string | null; alt?: string | null; caption?: string | null };

/** Former _includes/gallery_item.html */
export default function GalleryItem({ item, slug }: { item: GalleryItemData; slug: string }) {
  return (
    <div className="gallery__item section-list__item">
      {!item.src ? (
        <img src={`/assets/projects/${slug}/${item.img ?? ""}`} alt={item.alt ?? ""} className="gallery__img section-list__img" />
      ) : (
        <div className="gallery__video section-list__video">
          <img src="/assets/video_frame.png" alt={item.alt ?? ""} className="gallery__video-frame section-list__img" />{" "}
          <iframe
            src={item.src}
            frameBorder="0"
            {...{ webkitallowfullscreen: "", mozallowfullscreen: "" }}
            allowFullScreen
          ></iframe>
        </div>
      )}{" "}
      <RawHtml as="p" className="gallery__caption text--s" html={item.caption} />
    </div>
  );
}
