import * as React from "react";
import { Modal } from "@mui/material";
import { Painting } from "../../types";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

import styles from "./index.module.css";

interface PaintingModalProps {
  selectedPaint?: Painting;
  isOpen: boolean;
  handleToggle: any;
}

export default function PaintingModal(props: PaintingModalProps) {
  const imageUrl = props.selectedPaint?.image.url;
  const optimizedImageUrl = imageUrl
    ? (() => {
        const url = new URL(`https:${imageUrl}`);
        url.searchParams.set("fm", "webp");
        url.searchParams.set("q", "85");
        url.searchParams.set("w", "1600");
        return url.toString();
      })()
    : undefined;

  return (
    <Modal
      className={styles.modalContainer}
      onClose={props.handleToggle}
      open={props.isOpen}
    >
      <div className={styles.modalBody}>
        <div className={styles.imageContainer}>
          <Zoom>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              data-aos="fade-in"
              className={styles.image}
              alt={props.selectedPaint?.title || ""}
              src={optimizedImageUrl}
              loading="eager"
              decoding="async"
            />
          </Zoom>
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
