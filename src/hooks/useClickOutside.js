import { useEffect, useRef } from "react";

export default function useCloseModal(handler, listeningCapturing = true) {
  const ref = useRef();
  useEffect(
    function () {
      if (typeof document === "undefined") return;
      function handleClick(e) {
        if (ref.current && !ref.current.contains(e.target)) {
          handler();
        }
      }
      document.addEventListener("click", handleClick, listeningCapturing);
      return () =>
        document.removeEventListener("click", handleClick, listeningCapturing);
    },
    [handler, listeningCapturing]
  );
  return ref;
}
