const fileInput = document.getElementById("fileInput");
const formatOutput = document.getElementById("formatSelect");
const buttonSubmit = document.getElementById("submit");

buttonSubmit.addEventListener("click", async () => {
  const file = fileInput.files[0];
  console.log(file);
  if (!file) {
    alert("please select file");
  }
  const format = formatOutput.value;
  if (format === "webp") {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${file.name.split(".")[0]}.webp`;
        a.click();
      }, "image/webp");
    };
  } else if (format === "svg") {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.src = e.target.result;
      img.onload = () => {
        // استفاده از ImageTracer برای تبدیل به SVG
        ImageTracer.imageToSVG(img, function (svgstr) {
          const blob = new Blob([svgstr], { type: "image/svg+xml" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "converted.svg";
          a.click();
        });
      };
    };
    reader.readAsDataURL(file);
  }
});
