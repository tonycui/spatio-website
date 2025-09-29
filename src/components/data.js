import {
  FaceSmileIcon,
  ChartBarSquareIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  AdjustmentsHorizontalIcon,
  SunIcon,
  LockClosedIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";

import benefitOneImg from "../../public/img/benefit-one.png";
import benefitTwoImg from "../../public/img/benefit-two.png";

const benefitOne = {
  title: "Features",
  desc: "More performance, less resources, more security, user friendly.",
  image: benefitOneImg,
  bullets: [
    {
      title: "More performance",
      desc: "Currently the best-performing Geospatial Database & Geofencing Server.",
      icon: <FaceSmileIcon />,
    },
    {
      title: "Less resources",
      desc: "Less CPU, RAM and Storage usage than any other solution.",
      icon: <ChartBarSquareIcon />,
    },
    {
      title: "More security",
      desc: "Memory safety guaranteed by Rust's type system.",
      icon: <LockClosedIcon />,
    },
    {
      title: "User friendly",
      desc: "RESP protocol, fully Redis compatible.",
      icon: <UsersIcon />,
    },
  ],
};

const benefitTwo = {
  title: "Offer more benefits here",
  desc: "You can use this same layout with a flip image to highlight your rest of the benefits of your product. It can also contain an image or Illustration as above section along with some bullet points.",
  image: benefitTwoImg,
  bullets: [
    {
      title: "Mobile Responsive Template",
      desc: "Nextly is designed as a mobile first responsive template.",
      icon: <DevicePhoneMobileIcon />,
    },
    {
      title: "Powered by Next.js & TailwindCSS",
      desc: "This template is powered by latest technologies and tools.",
      icon: <AdjustmentsHorizontalIcon />,
    },
    {
      title: "Dark & Light Mode",
      desc: "Nextly comes with a zero-config light & dark mode. ",
      icon: <SunIcon />,
    },
  ],
};


export {benefitOne, benefitTwo};
