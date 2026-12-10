import * as React from "react";
import { useState } from "react";
import { Modal } from "@mui/material";
import { Painting } from "../../types";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

import styles from "./index.module.css";

interface PaintingModalProps {
  selectedPaint?: Painting;
  imageSrc?: string;
  isOpen: boolean;
  handleToggle: any;
}

export default function PaintingModal(props: PaintingModalProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = props.selectedPaint?.image.url;
  const sourceUrl = props.imageSrc || (imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `https:${imageUrl}`
    : undefined);

  React.useEffect(() => {
    setImageFailed(false);
  }, [sourceUrl]);

  return (
    <Modal
      className={styles.modalContainer}
      onClose={props.handleToggle}
      open={props.isOpen}
    >
      <div className={styles.modalBody}>
        <div className={styles.imageContainer}>
          {sourceUrl && !imageFailed ? (
            <Zoom>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-aos="fade-in"
                className={styles.image}
                alt={props.selectedPaint?.title || ""}
                src={sourceUrl}
                loading="eager"
                decoding="async"
                onError={() => setImageFailed(true)}
              />
            </Zoom>
          ) : (
            <p className={styles.imageError} role="status">
              No se pudo cargar la imagen. Inténtalo de nuevo más tarde.
            </p>
          )}
          <span className={styles.zoomHint} aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m15.4 15.4 5 5M10.8 7.5v6.6M7.5 10.8h6.6" />
            </svg>
            <span>Zoom</span>
          </span>
        </div>
        <div className={styles.infoContainer}>
          <p className={styles.paintTitle}>{props.selectedPaint?.title}</p>
          <p className={styles.paintType}>{props.selectedPaint?.type}</p>
          <p className={styles.paintSize}>{props.selectedPaint?.size}</p>
          <p className={styles.paintYear}>{props.selectedPaint?.year}</p>
          {props.selectedPaint?.isAvailable ? (
            <p className={styles.available}>DISPONIBLE</p>
          ) : (
            <p className={styles.sold}>VENDIDO</p>
          )}
        </div>
      </div>
    </Modal>
  );
}
