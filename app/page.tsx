"use client";
import Image from "next/image";
import { useRef } from "react";

const items = [
  {
    id: 1,
    img: "./business.png",
    headline: "Grow Your Business",
    title: "We help identify the best ways to improve your business",
    more: "Learn more",
  },

  {
    id: 2,
    img: "./brand.png",
    headline: "Improve brand loyalty",
    title: "We help identify the best ways to improve your business",
    more: "Learn more",
  },

  {
    id: 3,
    img: "./model.png",
    headline: "Improve Business Model",
    title: "We help identify the best ways to improve your business",
    more: "Learn more",
  },
];

const branditems = [
  {
    id: 1,
    img: "./icon1.png",
    title: "Completed Projects",
    value: "100 +",
  },
  {
    id: 2,
    img: "./icon2.png",
    title: "Customer Satisfaction",
    value: "20 %",
  },
  {
    id: 3,
    img: "./icon3.png",
    title: "Raised by Clients",
    value: "$10M",
  },
  {
    id: 4,
    img: "./icon4.png",
    title: "Years in Business",
    value: "2 yrs",
  },
];

const projects = [
  {
    id: 1,
    img: "./img1.png", // replace with actual image path
    title: "Digital Marketing Agency Website",
    description:
      "This is a website for a client who want to achieve their goals and meet their users needs while also increasing their reach. Across all platforms. This is a website rebrand",
  },
  {
    id: 2,
    img: "./img2.png",
    title: "Digital Marketing Agency Website",
    description:
      "This is a website for a client who want to achieve their goals and meet their users needs while also increasing their reach. Across all platforms. This is a website rebrand",
  },
  {
    id: 3,
    img: "./img3.png",
    title: "Digital Marketing Agency Website",
    description:
      "This is a website for a client who want to achieve their goals and meet their users needs while also increasing their reach. Across all platforms. This is a website rebrand",
  },
  {
    id: 4,
    img: "./img4.png",
    title: "Digital Marketing Agency Website",
    description:
      "This is a website for a client who want to achieve their goals and meet their users needs while also increasing their reach. Across all platforms. This is a website rebrand",
  },
];

const testimonials = [
  {
    id: 1,
    text: "Thank You for your service. I am very pleased with the result. I have seen exponencial growth in my business and its all thanks to your amazing service",
    name: "Emily Stones",
    role: "CEO, Marketing Guru",
    img: "./emily.png", // replace with actual path
  },
  {
    id: 2,
    text: "Thank You for your service. I am very pleased with the result. I have seen exponencial growth in my business and its all thanks to your amazing service",
    name: "Emily Stones",
    role: "CEO, Marketing Guru",
    img: "./emily.png",
  },
  {
    id: 3,
    text: "Thank You for your service. I am very pleased with the result. I have seen exponencial growth in my business and its all thanks to your amazing service",
    name: "Emily Stones",
    role: "CEO, Marketing Guru",
    img: "./emily.png",
  },
];

export default function Home() {
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const testimonialRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (
    elementRef: React.RefObject<HTMLDivElement | null>
  ) => {
    elementRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-col bg-green-200">
        <div className="flex flex-row justify-between py-5 px-20 ">
          <h4 className="font-sans text-black font-bold text-lg">
            Design
            <span className="font-sans text-orange-500 font-bold text-lg">
              AGENCY
            </span>
          </h4>

          <div className="flex flex-row gap-7 justify-center items-center">
            <h4
              onClick={() => scrollToSection(servicesRef)}
              className="text-black font-medium text-md cursor-pointer"
            >
              Services
            </h4>
            <h4
              onClick={() => scrollToSection(aboutRef)}
              className="text-black font-medium text-md cursor-pointer"
            >
              About Us
            </h4>
            <h4
              onClick={() => scrollToSection(testimonialRef)}
              className="text-black font-medium text-md cursor-pointer"
            >
              Contact Us
            </h4>
            <button
              className="text-black bg-transparent border border-green-500
                  rounded-md px-5 py-1"
            >
              Login
            </button>
            <button className="text-white  bg-green-600 rounded-md px-5 py-1">
              Register
            </button>
          </div>
        </div>

        <div className="flex flex-row p-20 justify-center">
          <div className="flex flex-col flex-1 justify-center">
            <h4 className="text-black font-bold text-6xl">
              Increase Your <br /> Customers Loyalty <br /> and Satisfaction
            </h4>
            <h4 className="text-gray-900 font-medium text-sm mt-5">
              We help businesses like yours earn more customers, <br /> standout
              from competitors, make more money
            </h4>
            <button
              className="text-white font-bold px-5 py-2 mt-5 bg-green-500 w-fit
               rounded-lg"
            >
              Get Started
            </button>
          </div>

          <div className="flex flex-1">
            <img src="./expert.png" className="object-cover" />
          </div>
        </div>

        <div className="flex flex-row justify-between bg-white px-20 py-10 mb-10">
          <img src="./google.png" className="object-cover" />
          <img src="./trello.png" className="object-cover" />
          <img src="./monday.png" className="object-cover" />
          <img src="./notion.png" className="object-cover" />
          <img src="./slack.png" className="object-cover" />
        </div>
      </div>

      <div ref={servicesRef} className="flex flex-col px-20 py-20 items-center justify-center">
        <h4 className="text-green-500 font-medium text-md">What We Do</h4>
        <h4 className="text-black font-bold text-2xl mt-2 text-center">
          We provide the Perfect Solution <br /> to your business growth
        </h4>

        <div className="flex flex-row mt-40">
          {items.map((item) => (
            <div className="flex flex-col" key={item.id}>
              <div
                className="flex flex-col p-7 justify-between items-start bg-green-200 w-fit
              rounded-2xl"
              >
                <img
                  src={item.img}
                  width={25}
                  height={25}
                  className="rounded-lg"
                />
              </div>

              <div className="flex flex-col mb-5 mt-5 gap-3">
                <h4 className="text-lg font-bold text-black">
                  {item.headline}
                </h4>
                <h4 className="text-sm font-medium text-gray-500 pr-20">
                  {item.title}
                </h4>
                <h4 className="text-sm font-medium text-gray-500">
                  {item.more}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-row items-center justify-center gap-10 mt-35">
          {branditems.map((item, index) => (
            <div key={item.id} className="flex flex-row items-center">
              {/* Item content */}
              <div className="flex flex-col gap-5 justify-center items-center px-6">
                <img src={item.img} alt={item.title} width={50} height={50} />
                <p className="mt-2 text-sm text-gray-600 font-bold">
                  {item.title}
                </p>
                <p className="text-green-600 font-bold text-2xl">
                  {item.value}
                </p>
              </div>

              {/* Divider, but not after the last item */}
              {index < branditems.length - 1 && (
                <div className="w-px h-26 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        ref={aboutRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 p-20 mt-20"
      >
        {projects.map((project) => (
          <div key={project.id} className="flex flex-col gap-3">
            <img src={project.img} alt={project.title} className="rounded-lg" />
            <h4 className="text-lg font-bold text-black mt-10">
              {project.title}
            </h4>
            <p className="text-gray-800 text-sm">{project.description}</p>
          </div>
        ))}
      </div>

      <div ref={testimonialRef} className="flex flex-col px-20 justify-center items-center">
        <h4 className="text-green-400 font-medium">TESTIMONIALS</h4>
        <h4 className="text-black font-bold text-2xl mt-5 text-center">
          See what our customer <br /> say about us
        </h4>

        <div className="flex flex-row mt-20 mb-20 gap-20">
          {testimonials.map((testimonial) => (
            <div
              className="flex flex-col shadow-lg p-5 rounded-2xl"
              key={testimonial.id}
            >
              <h4 className="text-black text-[0.7rem]">{testimonial.text}</h4>

              <div className="flex flex-row gap-5 mt-5 ">
                <img
                  src={testimonial.img}
                  className="rounded-[2rem] bg-gray-200 object-cover"
                />
                <div className="flex flex-col">
                  <h4 className="text-black font-bold text-lg">
                    {testimonial.name}
                  </h4>
                  <h4 className="text-black font-medium text-md">
                    {testimonial.role}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center items-center-safe mt-20 gap-5">
        <h4 className="text-green-400 font-bold text-lg">SUBSCRIBE</h4>
        <h4 className="text-black font-bold text-2xl text-center">
          Subscribe to get the latest <br /> news about us
        </h4>
        <h4 className="text-gray-500 font-medium text-[0.7rem]">
          Please drop your email below to get daily update about what we do
        </h4>

        <div className="flex flex-row border border-gray-600 rounded-2xl">
          <input
            type="text"
            placeholder="Email Address"
            className="w-[25rem] text-black
          font-medium text-md px-5"
          />
          <button className="rounded-2xl bg-amber-600 px-10 py-2 m-1">
            Subscribe
          </button>
        </div>
      </div>
      <div className="bg-green-600 text-black px-10 py-8 mt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Section */}
          <div>
            <h2 className="font-bold text-lg">WEB LOGO</h2>
            <p className="mt-2 text-sm">
              Some footer text about the Agency. Just a little description to
              help people understand you better
            </p>
            <div className="flex space-x-3 mt-4">
              <a
                href="#"
                className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
            <p className="mt-6 text-sm">Copyright Design Agency 2022</p>
          </div>

          {/* Middle Section */}
          <div>
            <h2 className="font-bold mb-2">Quick Links</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Right Section */}
          <div>
            <h2 className="font-bold mb-2">Address</h2>
            <p className="text-sm">
              Design Agency Head Office.
              <br />
              Airport Road
              <br />
              United Arab Emirate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
