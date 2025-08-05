import React from "react";
import { Box, MobileStepper } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import banner from "../../../assets/images/banner3.jpg";
import banner2 from "../../../assets/images/banner4.jpg";

const images = [
  {
    imgPath: banner,
  },
  {
    imgPath: banner2,
  },
];

function ProductBanner() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = images.length;

  const handleSlideChange = (swiper) => {
    setActiveStep(swiper.activeIndex);
  };

  return (
    <Box sx={{ flexGrow: 1, maxWidth: "100%" }}>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className}" style="margin: 0 4px;"></span>`;
          },
        }}
        direction={theme.direction === "rtl" ? "rtl" : "ltr"}
        onSlideChange={handleSlideChange}
        slidesPerView={1}
        spaceBetween={0}
        style={{ width: "100%" }}
      >
        {images.map((step, index) => (
          <SwiperSlide key={index}>
            <Box
              component="img"
              sx={{
                height: { xs: 150, sm: 255, md: 350 },
                display: "block",
                maxWidth: "100%",
                overflow: "hidden",
                width: "100%",
                objectFit: "cover",
              }}
              src={step.imgPath}
              alt={`banner-${index}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <MobileStepper
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        sx={{ justifyContent: "center", bgcolor: "transparent" }}
      />
    </Box>
  );
}

export default ProductBanner;