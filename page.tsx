"use client";
import SoundWidget from "./components/SoundWidget"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

export default function Page(){
  gsap.registerPlugin(ScrollTrigger);
  gsap.registerPlugin(ScrollToPlugin);
   const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const aboveRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const deliverWrapperRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const realStoriesWrapperRef = useRef<HTMLDivElement>(null);



  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const above = aboveRef.current;
    const media = mediaRef.current;
    const slider = sliderRef.current;
    const realStoriesWrapper = realStoriesWrapperRef.current;
   
      
    if (!media) return;
    if (!deliverWrapperRef.current) return;
  


    const totalWidth = track.scrollWidth;
    const viewportWidth = window.innerWidth;
    const scrollDistance = totalWidth - viewportWidth;

      const startValue = "top bottom";
  const endValue = () => `+=${scrollDistance}`;
   const SPEED = 0.6;

    ScrollTrigger.create({
    trigger: section,
    start: "center center",
    end: () => `+=${scrollDistance}`,
    pin: above,
    pinSpacing: false,
    
  });

    gsap.to(track, {
      x: -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "center center",
        end: () => `+=${scrollDistance*0.7}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    gsap.fromTo(
  media,
  {
    scale: 1,
    borderRadius: "0px",
  },
  {
    scale: 0.95,          
    borderRadius: "24px", 
    ease: "none",
    scrollTrigger: {
      trigger: media,
      immediateRender: false,
      start: "center bottom",
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  }
);

   gsap.to(deliverWrapperRef.current, {
    scaleX: 1.55, 
     scaleY: 1.30,            
    ease: "cubic-bezier(0.4, 0, 0.2, 1)",
    xPercent: 20,
    scrollTrigger: {
      trigger: deliverWrapperRef.current,
      start: "top 70%",       
      end: "top 20%",        
      scrub: 0.9,
      immediateRender: false,
    },
  });

  gsap.to(realStoriesWrapperRef.current, {
  scaleX: 1.15,
  scaleY: 1,
  xPercent: 10,
  ease: "none", 
  scrollTrigger: {
    trigger: realStoriesWrapperRef.current,
    start: "top 70%",
    end: "top 20%",
    scrub: 0.9,
    immediateRender: false,
  },
});

  const images = document.querySelectorAll(
    ".deliver-slide-images-wrapper img, .deliver-slide-images-wrapper video"
  );

function initReelsSlider(slider: HTMLElement) {
  let isDragging = false;
  let startX = 0;
  let currentX = 0;
  let prevTranslate = 0;

  const container = slider.closest(
    ".we-deliver-slider-wrapper"
  ) as HTMLElement;

  if (!container) return;

  let maxTranslate = 0;

  const updateBounds = () => {
    const totalWidth = slider.scrollWidth;
    const viewportWidth = container.offsetWidth;
    maxTranslate = viewportWidth - totalWidth;
  };

  updateBounds();
  window.addEventListener("resize", updateBounds);

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    startX = e.clientX;
    container.classList.add("dragging");
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;
    currentX = prevTranslate + deltaX;

    currentX = Math.max(
      Math.min(currentX, 0),
      maxTranslate
    );

    slider.style.transform = `translateX(${currentX}px)`;
  };

  const onPointerUp = () => {
    if (!isDragging) return;

    isDragging = false;
    container.classList.remove("dragging");

    const slides = slider.querySelectorAll(
      ".swiper-slide"
    );

    if (!slides.length) return;

    const slideWidth =
      (slides[0] as HTMLElement).offsetWidth;

    const direction =
      currentX - prevTranslate < 0 ? 1 : -1;

    let index =
      Math.round(Math.abs(prevTranslate) / slideWidth) +
      direction;

    index = Math.max(
      0,
      Math.min(index, slides.length - 1)
    );

    const targetX = -index * slideWidth;

    gsap.to(slider, {
      x: targetX,
      duration: 0.8,
      ease: "power4.out",
    });

    prevTranslate = targetX;
    currentX = targetX;
  };

  slider.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
}

const deliverSlider = document.querySelector(
  ".we-deliver-slider-wrapper .swiper-wrapper"
) as HTMLElement;

if (deliverSlider) {
  initReelsSlider(deliverSlider);
}

const realStoriesSlider = document.querySelector(
  "#real-stories-slider-section .swiper-wrapper"
) as HTMLElement;

if (realStoriesSlider) {
  initReelsSlider(realStoriesSlider);
}


    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return(
    
  <div>
    {/* <SoundWidget/> */}
    <div className="main-wrapper">
      <div className="main-sticky-sound-wrapper">
        <div className="sound-widget-sticky-wrapper">
          <div className="bg-sound-padding">
            <a href="#" className="bg-sound-widget btn-box w-inline-block">
              <div className="sound-icon w-embed">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={26}
                  height={20}
                  viewBox="0 0 26 20"
                  fill="none"
                >
                  <path
                    d="M13 1L13 19"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 5L19 15"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M25 7L25 13"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 6L7 14"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M1 8L1 12"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div
                className="sound-lottie"
                data-w-id="90534ff9-2698-d1b7-3652-39e8fd8a3ce5"
                data-animation-type="lottie"
                data-src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67bb5af961636e40e3e977ee_voice%20lottie.json"
                data-loop={1}
                data-direction={-1}
                data-autoplay={1}
                data-is-ix2-target={0}
                data-renderer="svg"
                data-default-duration={0}
                data-duration={0}
              />
              <div className="sound-button-outline w-embed">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={64}
                  height={64}
                  viewBox="0 0 64 64"
                  fill="none"
                  className="sound-btn-svg-outline"
                >
                  <defs>
                    <linearGradient
                      id="rotatingGradient"
                      x1="5.33333"
                      y1="61.037"
                      x2="69.9259"
                      y2="-5.33333"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="white" />
                      <stop offset="0.275" stopColor="#2B2D33" />
                      <stop offset="0.529955" stopColor="#545662" />
                      <stop offset={1} stopColor="white" />
                      {/* 🔁 Animate the gradient by rotating it infinitely */}
                      <animateTransform
                        id="rotateAnim_1"
                        attributeName="gradientTransform"
                        type="rotate"
                        from="360 32 32"
                        to="0 32 32"
                        dur="1.7s"
                        repeatCount={3}
                        fill="freeze"
                        begin="indefinite"
                      />
                    </linearGradient>
                  </defs>
                  <g opacity="0.34">
                    <rect
                      x={1}
                      y={-1}
                      width={62}
                      height={62}
                      rx={19}
                      transform="matrix(1 0 0 -1 0 62)"
                      stroke="url(#rotatingGradient)"
                      strokeWidth={2}
                    />
                  </g>
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
      <main className="main">
        <div className="main-widget-sticky-wrapper">
          <div className="main-widget">
            <div id="form-widget" className="main-widget-form-wrapper">
              <div className="main-widget-form w-form">
                <form
                  id="email-form"
                  name="email-form"
                  data-name="Email Form"
                  method="get"
                  data-wf-page-id="68441d0c4635034fbadfc64d"
                  data-wf-element-id="3298d990-3054-4373-b287-f9a1073f1c9d"
                >
                  <div className="hidden">
                    <input
                      type="submit"
                      data-wait="Please wait..."
                      id="submit-form-btn"
                      className="w-button"
                      defaultValue="Submit"
                    />
                  </div>
                  <div
                    data-current="Tab 1"
                    data-easing="ease"
                    data-duration-in={0}
                    data-duration-out={0}
                    className="widget-form-tabs w-tabs"
                  >
                    <div className="widget-form-tabs-menu w-tab-menu">
                      <a
                        data-w-tab="Tab 1"
                        id="init-step-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link w--current"
                      >
                        <div>Tab 1</div>
                      </a>
                      <a
                        data-w-tab="Tab 2"
                        id="i-need-to-step-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link"
                      >
                        <div>Tab 2</div>
                      </a>
                      <a
                        data-w-tab="Tab 3"
                        id="expert-tab-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link"
                      >
                        <div>Tab 3</div>
                      </a>
                      <a
                        data-w-tab="Tab 4"
                        id="stage-tab-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link"
                      >
                        <div>Tab 3</div>
                      </a>
                      <a
                        data-w-tab="Tab 5"
                        id="primary-goal-tab-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link"
                      >
                        <div>Tab 3</div>
                      </a>
                      <a
                        data-w-tab="Tab 6"
                        id="prototype-tab-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link"
                      >
                        <div>Tab 3</div>
                      </a>
                      <a
                        data-w-tab="Tab 7"
                        id="final-form-tab-trigger"
                        className="widget-form-tab-link w-inline-block w-tab-link"
                      >
                        <div>Tab 3</div>
                      </a>
                    </div>
                    <div className="widget-form-tabs-content w-tab-content">
                      <div
                        data-w-tab="Tab 1"
                        id="initial-tab"
                        className="widget-form-tab-pane w-tab-pane w--tab-active"
                      >
                        <div className="widget-greetings-wrapper">
                          <div className="flex justify-between gap-10">
                            <div className="relative text-form-heading">
                              <div
                                chars-split=""
                                className="widget-greetings-text heading-without-sound"
                              >
                                Let’s get started! <br />
                                Please share a few basic details with us so we
                                can start the conversation.
                              </div>
                              <div
                                chars-split=""
                                className="widget-greetings-text heading-with-sound"
                              >
                                Let’s get started! <br />
                                Please share a few basic details with us so we
                                can start the conversation.
                              </div>
                            </div>
                            <a
                              id="tell-us-btn"
                              href="#"
                              className="btn-box open-close-btn mob-show w-inline-block"
                            >
                              <img
                                loading="lazy"
                                src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                alt=""
                              />
                            </a>
                          </div>
                          <div className="widget-greetings-cta-wrapper">
                            <a
                              id="first-form-btn"
                              href="#"
                              className="primary-cta start w-button"
                            >
                              Start
                            </a>
                          </div>
                        </div>
                        <div className="tab-footer">
                          <div className="flex-gap-8 footer-tab-content" />
                        </div>
                      </div>
                      <div
                        data-w-tab="Tab 2"
                        id="i-need-to-step"
                        className="widget-form-tab-pane w-tab-pane"
                      >
                        <div className="widget-form-step-wrapper">
                          <div className="widget-form-step">
                            <div className="widget-form-step-head">
                              <div className="text-form-heading text-white">
                                I need to…
                              </div>
                              <a
                                href="#"
                                className="btn-box open-close-btn mob-show w-inline-block"
                              >
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                  alt=""
                                />
                              </a>
                            </div>
                            <div className="widget-form-step-body widget-form-scrollable i-need-step-body scroll-form-body">
                              <label className="widget-radio w-radio">
                                <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                <input
                                  type="radio"
                                  name="i-need"
                                  id="hire-a-dedicated-designer-or-developer"
                                  data-name="i need"
                                  style={{
                                    opacity: 0,
                                    position: "absolute",
                                    zIndex: -1
                                  }}
                                  defaultValue="hire a dedicated designer or developer"
                                />
                                <div className="widget-radio-num">01</div>
                                <span
                                  className="widget-radio-text w-form-label"
                                  htmlFor="hire-a-dedicated-designer-or-developer"
                                >
                                  hire a dedicated designer or developer
                                </span>
                              </label>
                              <label className="widget-radio w-radio">
                                <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                <input
                                  type="radio"
                                  name="i-need"
                                  id="build-a-new-product-MVP"
                                  data-name="i need"
                                  style={{
                                    opacity: 0,
                                    position: "absolute",
                                    zIndex: -1
                                  }}
                                  defaultValue="build a new product (MVP)"
                                />
                                <div className="widget-radio-num">02</div>
                                <span
                                  className="widget-radio-text w-form-label"
                                  htmlFor="build-a-new-product-MVP"
                                >
                                  build a new product (MVP)
                                </span>
                              </label>
                              <label className="widget-radio w-radio">
                                <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                <input
                                  type="radio"
                                  name="i-need"
                                  id="give-my-website-or-app-a-fresh-redesign"
                                  data-name="i need"
                                  style={{
                                    opacity: 0,
                                    position: "absolute",
                                    zIndex: -1
                                  }}
                                  defaultValue="give my website or app a fresh redesign"
                                />
                                <div className="widget-radio-num">03</div>
                                <span
                                  className="widget-radio-text w-form-label"
                                  htmlFor="give-my-website-or-app-a-fresh-redesign"
                                >
                                  give my website or app a fresh redesign
                                </span>
                              </label>
                              <label className="widget-radio w-radio">
                                <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                <input
                                  type="radio"
                                  name="i-need"
                                  id="turn-my-idea-into-a-clickable-prototype"
                                  data-name="i need"
                                  style={{
                                    opacity: 0,
                                    position: "absolute",
                                    zIndex: -1
                                  }}
                                  defaultValue="turn my idea into a clickable prototype"
                                />
                                <div className="widget-radio-num">04</div>
                                <span
                                  className="widget-radio-text w-form-label"
                                  htmlFor="turn-my-idea-into-a-clickable-prototype"
                                >
                                  turn my idea into a clickable prototype
                                </span>
                              </label>
                              <label className="widget-radio without-border w-radio">
                                <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                <input
                                  type="radio"
                                  name="i-need"
                                  id="help-with-something-else"
                                  data-name="i need"
                                  style={{
                                    opacity: 0,
                                    position: "absolute",
                                    zIndex: -1
                                  }}
                                  defaultValue="help with something else"
                                />
                                <div className="widget-radio-num">05</div>
                                <span
                                  className="widget-radio-text w-form-label"
                                  htmlFor="help-with-something-else"
                                >
                                  help with something else
                                </span>
                              </label>
                            </div>
                            <div className="widget-form-step-footer">
                              <div className="back-btn-wrapper">
                                <figure className="box-wrapper widget-back-btn">
                                  <img
                                    loading="lazy"
                                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67569d738f1a8d1484e3bd7e_arrow-left.svg"
                                    alt=""
                                  />
                                </figure>
                                <div>
                                  <div className="box-wrapper mob-hide form">
                                    <div className="progress-embed box-image w-embed">
                                      <canvas
                                        className="progress-canvas"
                                        width={200}
                                        height={200}
                                      />
                                    </div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a9c5a42598baeb64d5315_Mark.svg"
                                      loading="lazy"
                                      alt=""
                                      className="box-image-mask"
                                    />
                                  </div>
                                </div>
                              </div>
                              <a
                                href="#"
                                className="primary-cta widget-next-btn w-button"
                              >
                                Continue
                              </a>
                            </div>
                          </div>
                          <div className="tab-footer">
                            <div className="flex-gap-8 footer-tab-content" />
                          </div>
                        </div>
                      </div>
                      <div
                        data-w-tab="Tab 3"
                        id="expert-tab"
                        className="widget-form-tab-pane w-tab-pane"
                      >
                        <div className="widget-form-step-wrapper">
                          <div className="widget-form-step">
                            <div className="widget-form-step-head">
                              <div className="text-form-heading text-white pt-0">
                                Which expert would you
                                <br />
                                like to hire for your project?
                              </div>
                              <a
                                href="#"
                                className="btn-box open-close-btn mob-show w-inline-block"
                              >
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                  alt=""
                                />
                              </a>
                            </div>
                            <div
                              id="widget-form-expert-body"
                              className="widget-form-step-body widget-form-scrollable scroll-form-body"
                            >
                              <div className="widget-form-step-grid">
                                <div className="collumn">
                                  <label className="w-checkbox widget-checkbox">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="UX-Designer"
                                      id="UX-Designer"
                                      data-name="UX Designer"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">01</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="UX-Designer"
                                    >
                                      UX Designer
                                    </span>
                                  </label>
                                  <label className="w-checkbox widget-checkbox">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="UI-Designer"
                                      id="UI-Designer"
                                      data-name="UI Designer"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">02</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="UI-Designer"
                                    >
                                      UI Designer
                                    </span>
                                  </label>
                                  <label className="w-checkbox widget-checkbox">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="Motion-Designer"
                                      id="Motion-Designer"
                                      data-name="Motion Designer"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">03</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Motion-Designer"
                                    >
                                      Motion Designer
                                    </span>
                                  </label>
                                  <label className="w-checkbox widget-checkbox without-border mob-with-border">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="Front-End-Developer"
                                      id="Front-End-Developer"
                                      data-name="Front-End Developer"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">04</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Front-End-Developer"
                                    >
                                      Front-End Developer
                                    </span>
                                  </label>
                                </div>
                                <div className="collumn">
                                  <label className="w-checkbox widget-checkbox">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="Back-End-Developer"
                                      id="Back-End-Developer"
                                      data-name="Back-End Developer"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">05</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Back-End-Developer"
                                    >
                                      Back-End Developer
                                    </span>
                                  </label>
                                  <label className="w-checkbox widget-checkbox">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="Project-Manager"
                                      id="Project-Manager"
                                      data-name="Project Manager"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">06</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Project-Manager"
                                    >
                                      Project Manager
                                    </span>
                                  </label>
                                  <label className="w-checkbox widget-checkbox">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="DevOps-Cloud"
                                      id="DevOps-Cloud"
                                      data-name="DevOps & Cloud"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">07</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="DevOps-Cloud"
                                    >
                                      DevOps &amp; Cloud
                                    </span>
                                  </label>
                                  <label className="w-checkbox widget-checkbox without-border">
                                    <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                    <input
                                      type="checkbox"
                                      name="QA-tester"
                                      id="QA-tester"
                                      data-name="QA tester"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                    />
                                    <div className="widget-radio-num">08</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="QA-tester"
                                    >
                                      QA tester
                                    </span>
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="widget-form-step-footer">
                              <div className="back-btn-wrapper">
                                <figure className="box-wrapper widget-back-btn">
                                  <img
                                    loading="lazy"
                                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67569d738f1a8d1484e3bd7e_arrow-left.svg"
                                    alt=""
                                  />
                                </figure>
                                <div>
                                  <div className="box-wrapper mob-hide form">
                                    <div className="progress-embed box-image w-embed">
                                      <canvas
                                        className="progress-canvas"
                                        width={200}
                                        height={200}
                                      />
                                    </div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a9c5a42598baeb64d5315_Mark.svg"
                                      loading="lazy"
                                      alt=""
                                      className="box-image-mask"
                                    />
                                  </div>
                                </div>
                              </div>
                              <a
                                href="#"
                                className="primary-cta widget-next-btn w-button"
                              >
                                Continue
                              </a>
                            </div>
                          </div>
                          <div className="tab-footer">
                            <div className="flex-gap-8 footer-tab-content" />
                          </div>
                        </div>
                      </div>
                      <div
                        data-w-tab="Tab 4"
                        id="stage-tab"
                        className="widget-form-tab-pane w-tab-pane"
                      >
                        <div className="widget-form-step-wrapper">
                          <div className="widget-form-step">
                            <div className="widget-form-step-head">
                              <div className="text-form-heading text-white">
                                What stage is your
                                <br />
                                project currently in?
                              </div>
                              <a
                                href="#"
                                className="btn-box open-close-btn mob-show w-inline-block"
                              >
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                  alt=""
                                />
                              </a>
                            </div>
                            <div className="widget-form-step-body widget-form-scrollable scroll-form-body">
                              <div className="widget-form-step-grid">
                                <div className="collumn">
                                  <label className="widget-radio w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="Idea-stage-2"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="Idea stage"
                                    />
                                    <div className="widget-radio-num">01</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Idea-stage-2"
                                    >
                                      Idea stage
                                    </span>
                                  </label>
                                  <label className="widget-radio w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="Concept-stage"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="Concept stage"
                                    />
                                    <div className="widget-radio-num">02</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Concept-stage"
                                    >
                                      Concept stage
                                    </span>
                                  </label>
                                  <label className="widget-radio w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="Design-is-ready"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="Design is ready"
                                    />
                                    <div className="widget-radio-num">03</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Design-is-ready"
                                    >
                                      Design is ready
                                    </span>
                                  </label>
                                  <label className="widget-radio without-border mob-with-border w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="I-have-a-prototype"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="I have a prototype"
                                    />
                                    <div className="widget-radio-num">04</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="I-have-a-prototype"
                                    >
                                      I have a prototype
                                    </span>
                                  </label>
                                </div>
                                <div className="collumn">
                                  <label className="widget-radio w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="Development-in-progress"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="Development in progress"
                                    />
                                    <div className="widget-radio-num">05</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Development-in-progress"
                                    >
                                      Development in progress
                                    </span>
                                  </label>
                                  <label className="widget-radio w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="Launch-preparation"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="Launch preparation"
                                    />
                                    <div className="widget-radio-num">06</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Launch-preparation"
                                    >
                                      Launch preparation
                                    </span>
                                  </label>
                                  <label className="widget-radio last w-radio">
                                    <div className="w-form-formradioinput w-form-formradioinput--inputType-custom widget-radio-input w-radio-input" />
                                    <input
                                      type="radio"
                                      name="project-stage"
                                      id="Launched-needs-optimization"
                                      data-name="project stage"
                                      style={{
                                        opacity: 0,
                                        position: "absolute",
                                        zIndex: -1
                                      }}
                                      defaultValue="Launched, needs optimization"
                                    />
                                    <div className="widget-radio-num">07</div>
                                    <span
                                      className="widget-radio-text w-form-label"
                                      htmlFor="Launched-needs-optimization"
                                    >
                                      Launched, needs optimization
                                    </span>
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="widget-form-step-footer">
                              <div className="back-btn-wrapper">
                                <figure className="box-wrapper widget-back-btn">
                                  <img
                                    loading="lazy"
                                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67569d738f1a8d1484e3bd7e_arrow-left.svg"
                                    alt=""
                                  />
                                </figure>
                                <div>
                                  <div className="box-wrapper mob-hide form">
                                    <div className="progress-embed box-image w-embed">
                                      <canvas
                                        className="progress-canvas"
                                        width={200}
                                        height={200}
                                      />
                                    </div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a9c5a42598baeb64d5315_Mark.svg"
                                      loading="lazy"
                                      alt=""
                                      className="box-image-mask"
                                    />
                                  </div>
                                </div>
                              </div>
                              <a
                                href="#"
                                className="primary-cta widget-next-btn w-button"
                              >
                                Continue
                              </a>
                            </div>
                          </div>
                          <div className="tab-footer">
                            <div className="flex-gap-8 footer-tab-content" />
                          </div>
                        </div>
                      </div>
                      <div
                        data-w-tab="Tab 5"
                        id="primary-goal-tab"
                        className="widget-form-tab-pane w-tab-pane"
                      >
                        <div className="widget-form-step-wrapper">
                          <div className="widget-form-step">
                            <div className="widget-form-step-head">
                              <div className="text-form-heading text-white">
                                What’s your primary
                                <br />
                                goal for the redesign?
                              </div>
                              <a
                                href="#"
                                className="btn-box open-close-btn mob-show w-inline-block"
                              >
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                  alt=""
                                />
                              </a>
                            </div>
                            <div className="widget-form-step-body scroll-form-body">
                              <div className="collumn">
                                <label className="w-checkbox widget-checkbox">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Improve-user-experience"
                                    id="Improve-user-experience"
                                    data-name="Improve user experience"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">01</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Improve-user-experience"
                                  >
                                    Improve user experience
                                  </span>
                                </label>
                                <label className="w-checkbox widget-checkbox">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Update-the-visual-design"
                                    id="Update-the-visual-design"
                                    data-name="Update the visual design"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">02</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Update-the-visual-design"
                                  >
                                    Update the visual design
                                  </span>
                                </label>
                                <label className="w-checkbox widget-checkbox">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Optimize-for-performance"
                                    id="Optimize-for-performance"
                                    data-name="Optimize for performance"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">03</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Optimize-for-performance"
                                  >
                                    Optimize for performance
                                  </span>
                                </label>
                                <label className="w-checkbox widget-checkbox without-border">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Add-new-features"
                                    id="Add-new-features"
                                    data-name="Add new features"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">04</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Add-new-features"
                                  >
                                    Add new features
                                  </span>
                                </label>
                              </div>
                            </div>
                            <div className="widget-form-step-footer">
                              <div className="back-btn-wrapper">
                                <figure className="box-wrapper widget-back-btn">
                                  <img
                                    loading="lazy"
                                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67569d738f1a8d1484e3bd7e_arrow-left.svg"
                                    alt=""
                                  />
                                </figure>
                                <div>
                                  <div className="box-wrapper mob-hide form">
                                    <div className="progress-embed box-image w-embed">
                                      <canvas
                                        className="progress-canvas"
                                        width={200}
                                        height={200}
                                      />
                                    </div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a9c5a42598baeb64d5315_Mark.svg"
                                      loading="lazy"
                                      alt=""
                                      className="box-image-mask"
                                    />
                                  </div>
                                </div>
                              </div>
                              <a
                                href="#"
                                className="primary-cta widget-next-btn w-button"
                              >
                                Continue
                              </a>
                            </div>
                          </div>
                          <div className="tab-footer">
                            <div className="flex-gap-8 footer-tab-content" />
                          </div>
                        </div>
                      </div>
                      <div
                        data-w-tab="Tab 6"
                        id="prototype-tab"
                        className="widget-form-tab-pane w-tab-pane"
                      >
                        <div className="widget-form-step-wrapper">
                          <div className="widget-form-step">
                            <div className="widget-form-step-head">
                              <div className="text-form-heading text-white">
                                What do you want to achieve <br />
                                with the prototype?
                              </div>
                              <a
                                href="#"
                                className="btn-box open-close-btn mob-show w-inline-block"
                              >
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                  alt=""
                                />
                              </a>
                            </div>
                            <div className="widget-form-step-body scroll-form-body">
                              <div className="collumn">
                                <label className="w-checkbox widget-checkbox">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Validate-the-idea-with-users"
                                    id="Validate-the-idea-with-users"
                                    data-name="Validate the idea with users"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">01</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Validate-the-idea-with-users"
                                  >
                                    Validate the idea with users
                                  </span>
                                </label>
                                <label className="w-checkbox widget-checkbox">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Present-to-stakeholders-or-investors"
                                    id="Present-to-stakeholders-or-investors"
                                    data-name="Present to stakeholders or investors"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">02</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Present-to-stakeholders-or-investors"
                                  >
                                    Present to stakeholders or investors
                                  </span>
                                </label>
                                <label className="w-checkbox widget-checkbox without-border">
                                  <div className="w-checkbox-input w-checkbox-input--inputType-custom widget-checkbox-input" />
                                  <input
                                    type="checkbox"
                                    name="Refine-design-details-before-development"
                                    id="Refine-design-details-before-development"
                                    data-name="Refine design details before development"
                                    style={{
                                      opacity: 0,
                                      position: "absolute",
                                      zIndex: -1
                                    }}
                                  />
                                  <div className="widget-radio-num">03</div>
                                  <span
                                    className="widget-radio-text w-form-label"
                                    htmlFor="Refine-design-details-before-development"
                                  >
                                    Refine design details before development
                                  </span>
                                </label>
                              </div>
                            </div>
                            <div className="widget-form-step-footer">
                              <div className="back-btn-wrapper">
                                <figure className="box-wrapper widget-back-btn">
                                  <img
                                    loading="lazy"
                                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67569d738f1a8d1484e3bd7e_arrow-left.svg"
                                    alt=""
                                  />
                                </figure>
                                <div>
                                  <div className="box-wrapper mob-hide form">
                                    <div className="progress-embed box-image w-embed">
                                      <canvas
                                        className="progress-canvas"
                                        width={200}
                                        height={200}
                                      />
                                    </div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a9c5a42598baeb64d5315_Mark.svg"
                                      loading="lazy"
                                      alt=""
                                      className="box-image-mask"
                                    />
                                  </div>
                                </div>
                              </div>
                              <a
                                href="#"
                                className="primary-cta widget-next-btn w-button"
                              >
                                Continue
                              </a>
                            </div>
                          </div>
                          <div className="tab-footer">
                            <div className="flex-gap-8 footer-tab-content" />
                          </div>
                        </div>
                      </div>
                      <div
                        data-w-tab="Tab 7"
                        id="final-form-tab"
                        className="widget-form-tab-pane w-tab-pane"
                      >
                        <div className="widget-form-step-wrapper">
                          <div className="widget-form-step last">
                            <div className="widget-form-step-head">
                              <div className="text-form-heading text-white _w-640">
                                Almost there! Tell us a bit about yourself to
                                wrap it up.
                              </div>
                              <a
                                href="#"
                                className="btn-box open-close-btn mob-show w-inline-block"
                              >
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                                  alt=""
                                />
                              </a>
                            </div>
                            <div className="widget-form-step-body scroll-form-body">
                              <div className="input-wrapper">
                                <input
                                  className="input w-input"
                                  autofocus="true"
                                  maxLength={256}
                                  name="Full-name"
                                  data-name="Full name"
                                  placeholder=""
                                  type="text"
                                  id="Full-name"
                                />
                                <label htmlFor="" className="input-label">
                                  Your name
                                </label>
                                <div className="input-error-text">
                                  Required.
                                </div>
                              </div>
                              <div className="input-wrapper">
                                <input
                                  className="input w-input"
                                  maxLength={256}
                                  name="Email-address"
                                  data-name="Email address"
                                  placeholder=""
                                  type="text"
                                  id="Email-address"
                                />
                                <label htmlFor="" className="input-label">
                                  Your email address
                                </label>
                                <div className="input-error-text">
                                  Incorrect email format.
                                </div>
                              </div>
                              <div className="textarea-wrapper">
                                <textarea
                                  className="textarea w-input"
                                  maxLength={5000}
                                  name="Tell-us-more"
                                  data-name="Tell us more"
                                  placeholder=""
                                  minLength={1}
                                  id="Tell-us-more"
                                  defaultValue={""}
                                />
                                <label htmlFor="" className="input-label">
                                  Tell us more
                                  <span className="label-span">
                                    {" "}
                                    (optional)
                                  </span>
                                </label>
                              </div>
                              <div className="hidden">
                                <div className="w-embed">
                                  <input
                                    name="Experts-to-hire-text"
                                    data-name="Experts-to-hire-text"
                                    placeholder=""
                                    type="hidden"
                                    id="Experts-to-hire-text"
                                  />
                                  <input
                                    name="Primary-goal-for-redesign-text"
                                    data-name="Primary-goal-for-redesign-text"
                                    placeholder=""
                                    type="hidden"
                                    id="Primary-goal-for-redesign-text"
                                  />
                                  <input
                                    name="What-do-you-want-to-achieve-with-the-prototype-text"
                                    data-name="What-do-you-want-to-achieve-with-the-prototype-text"
                                    placeholder=""
                                    type="hidden"
                                    id="What-do-you-want-to-achieve-with-the-prototype-text"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="widget-form-step-footer">
                              <div className="back-btn-wrapper">
                                <figure className="box-wrapper widget-back-btn">
                                  <img
                                    loading="lazy"
                                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67569d738f1a8d1484e3bd7e_arrow-left.svg"
                                    alt=""
                                  />
                                </figure>
                                <div>
                                  <div className="box-wrapper mob-hide form">
                                    <div className="progress-embed box-image w-embed">
                                      <canvas
                                        className="progress-canvas"
                                        width={200}
                                        height={200}
                                      />
                                    </div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a9c5a42598baeb64d5315_Mark.svg"
                                      loading="lazy"
                                      alt=""
                                      className="box-image-mask"
                                    />
                                  </div>
                                </div>
                              </div>
                              <a
                                id="send-form-mock-btn"
                                href="#"
                                className="primary-cta widget-next-btn w-button"
                              >
                                Send
                              </a>
                            </div>
                          </div>
                          <div className="tab-footer">
                            <div className="flex-gap-8 footer-tab-content" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
                <div className="widget-form-success w-form-done">
                  <div className="widget-success-text-wrapper">
                    <div className="widget-success-text-flex">
                      <div className="relative text-form-heading">
                        <div
                          chars-split=""
                          className="widget-greetings-success-text heading-without-sound"
                        >
                          Thank you for the details—they’re super helpful! Your
                          message is safely in our inbox. Stay awesome!
                        </div>
                        <div
                          chars-split=""
                          className="widget-greetings-success-text heading-with-sound"
                        >
                          Thank you for the details—they’re super helpful! Your
                          message is safely in our inbox. Stay awesome!
                        </div>
                      </div>
                      <a
                        href="#"
                        className="btn-box open-close-btn mob-show w-inline-block"
                      >
                        <img
                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67536790bb3712bbb7826d97_menu.svg"
                          loading="lazy"
                          alt=""
                        />
                      </a>
                    </div>
                    <div className="widget-success-cta">
                      <a
                        href="#"
                        className="primary-cta open-close-btn w-button"
                      >
                        Okay, close it up!
                      </a>
                    </div>
                  </div>
                  <div className="tab-footer">
                    <div className="flex-gap-8 footer-tab-content" />
                  </div>
                </div>
                <div className="w-form-fail">
                  <div>
                    Oops! Something went wrong while submitting the form.
                  </div>
                </div>
              </div>
            </div>
            <div className="form-widget-content open-close-btn">
              <div
                id="tell-us-text"
                className="text-base-gray no-wrap tell-about-text"
              >
                Tell us about your needs
              </div>
              <div className="widget-btns">
                <div className="relative mob-show">
                  <a
                    href="#"
                    className="bg-sound-widget mob btn-box w-inline-block"
                  >
                    <div className="sound-button-outline w-embed">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={64}
                        height={64}
                        viewBox="0 0 64 64"
                        fill="none"
                        className="sound-btn-svg-outline"
                      >
                        <defs>
                          <linearGradient
                            id="rotatingGradient_2"
                            x1="5.33333"
                            y1="61.037"
                            x2="69.9259"
                            y2="-5.33333"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="white" />
                            <stop offset="0.275" stopColor="#2B2D33" />
                            <stop offset="0.529955" stopColor="#545662" />
                            <stop offset={1} stopColor="white" />
                            {/* 🔁 Animate the gradient by rotating it infinitely */}
                            <animateTransform
                              id="rotateAnim_2"
                              attributeName="gradientTransform"
                              type="rotate"
                              from="360 32 32"
                              to="0 32 32"
                              dur="1.7s"
                              repeatCount={3}
                              fill="freeze"
                              begin="indefinite"
                            />
                          </linearGradient>
                        </defs>
                        <g opacity="0.34">
                          <rect
                            x={1}
                            y={-1}
                            width={62}
                            height={62}
                            rx={19}
                            transform="matrix(1 0 0 -1 0 62)"
                            stroke="url(#rotatingGradient_2)"
                            strokeWidth={2}
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="sound-icon w-embed">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={26}
                        height={20}
                        viewBox="0 0 26 20"
                        fill="none"
                      >
                        <path
                          d="M13 1L13 19"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M19 5L19 15"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M25 7L25 13"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7 6L7 14"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M1 8L1 12"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div
                      className="sound-lottie"
                      data-w-id="f87eb16a-c4e2-9014-1986-cd9e8f3eb474"
                      data-animation-type="lottie"
                      data-src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67bb5af961636e40e3e977ee_voice%20lottie.json"
                      data-loop={1}
                      data-direction={-1}
                      data-autoplay={1}
                      data-is-ix2-target={0}
                      data-renderer="svg"
                      data-default-duration={0}
                      data-duration={0}
                    />
                  </a>
                </div>
                <a href="#" className="btn-box w-inline-block">
                  <div className="btn-box-lines-icon w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        d="M17 13L0.999999 13"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M17 5L0.999999 5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </a>
              </div>
            </div>
            <div id="second-slider-btns" className="slider-btns">
              <div className="we-deliver-expanded">
                <div className="we-deliver-expanded-top w-dyn-list">
                  <div
                    role="list"
                    className="we-deliver-expanded-list w-dyn-items"
                  >
                    <div
                      data-slider-content-slug="corwin"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Corwin</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Corwin is one of the most forward-thinking real
                            estate developers in Europe. For years, we’ve worked
                            as an extension of their team—designing and
                            delivering a wide range of digital projects, from
                            product microsites to high-end marketing websites
                            and internal platforms. Our shared goal has always
                            been simple: to reflect the architectural quality of
                            their developments through equally refined digital
                            experiences.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Backend
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="spotify"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Spotify</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Together with our friends at Fantasy, we helped
                            design and develop Spotify’s interactive brand
                            guidelines website. Acting as an extension of their
                            design and engineering team, we brought Spotify’s
                            visual identity to life through a dynamic,
                            intuitive, and engaging digital experience – built
                            to reflect the energy and clarity of one of the
                            world’s most iconic brands.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Illustrations
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="skipcash"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>SkipCash</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Helping SkipCash bring secure and seamless mobile
                            payments to life in Qatar. We partnered on
                            everything from product strategy and UX/UI design to
                            full web and mobile development. The result? A
                            modern, intuitive platform that secured strategic
                            partnerships, millions in funding, and became one of
                            the region’s most interesting startups.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                App development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Backend
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Investor decks
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="royal-caribbean"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Royal Caribbean</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            We collaborated with the amazing team at Fantasy on
                            a project for Royal Caribbean—one of the world’s
                            largest and most renowned cruise lines—stepping in
                            as an extended design and development team to
                            support wherever needed. From high-fidelity
                            prototypes to seamless booking flows and onboard
                            experiences, we helped bring new ideas to life.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Illustrations
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                App development
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="petzey"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Petzey</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            We partnered with Petzey to design and build a
                            digital platform that brings veterinary care closer
                            to pet owners—anytime, anywhere. From UX strategy
                            and visual design to development, we delivered a
                            seamless experience that lets users instantly
                            connect with licensed vets via chat or video call.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                App development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Backend
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="tatra-banka"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Tatra Banka</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            We partnered with Tatra banka to design and develop
                            a seamless digital banking experience – reimagining
                            their entire online ecosystem to better attract and
                            serve clients. Our collaboration resulted in a
                            modern, user-focused platform that not only elevated
                            the brand’s digital presence but also helped Tatra
                            banka earn the title of The Most Innovative Bank in
                            the World by Global Finance Magazine in 2019.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="caribu"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Caribu</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Caribu, an innovative video-calling app, has
                            revolutionized family communication by combining
                            children's books and activities. The app has won
                            multiple awards, including "TIME Magazine’s Best
                            Inventions of 2019" and "Best App of 2020 by App
                            Store". Our team was instrumental in the app's
                            design, creating features that make connecting with
                            loved ones a fun and engaging experience for all.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Illustrations
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="reapp"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>NAN</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Helping NAN simplify complex operations. NAN handles
                            property appraisals across all 50 states. We helped
                            them turn a complicated process into a smoother,
                            faster digital experience – for both their team and
                            their clients. It wasn’t about flashy design. It was
                            about building something that works better. And
                            that’s exactly what we did.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Branding
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="select"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Select</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Confidential, but significant. Some of our most
                            impactful work never makes it to our portfolio. This
                            is just one example of the many confidential
                            projects we've worked on—partnering with global
                            enterprises to deliver strategy, design, and
                            engineering. When trust matters most, clients choose
                            us for our discretion and reliability.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div className="hidden w-dyn-empty">
                            <div>No items found.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="unreal-estate"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Unreal Estate</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            Unreal Estate is reshaping how people buy and sell
                            homes—faster, easier, and more affordable. We helped
                            redesign their entire digital experience, giving
                            their team the tools to scale and their users a
                            smoother journey. A lean team. A bold idea. A
                            transformation done right.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                App development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Backend
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="quan"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Quan</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            From idea to launch – and everything in between. We
                            partnered on building a unique video-learning
                            platform where fans could connect with their
                            favorite musicians in a meaningful, personal way.
                            Users could ask questions, get personalized video
                            answers, and learn directly from world-class
                            artists. This wasn’t just an app. It was a
                            full-scale product.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Strategy
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Naming
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Branding
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Prototyping
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                App development
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-slider-content-slug="greystone"
                      role="listitem"
                      className="we-deliver-expanded-item w-dyn-item"
                    >
                      <div className="expanded-item-name">
                        <div>Greystone</div>
                      </div>
                      <div className="expanded-item-content">
                        <div className="expanded-item-rich-text w-richtext">
                          <p>
                            For years, we’ve been an extension of the Greystone
                            team, seamlessly integrating into their workflow to
                            design, develop, and test a wide range of projects.
                            Our collaboration has gone beyond typical
                            client-agency relationships – we've integrated
                            deeply into their team, working as an in-house unit.
                          </p>
                        </div>
                        <div className="we-deliver-categories-wrapper w-dyn-list">
                          <div
                            role="list"
                            className="we-deliver-categories-list w-dyn-items"
                          >
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UX
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                UI
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Motion design
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Design system
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                {" "}
                                Web development
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Manual testing
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Backend
                              </div>
                            </div>
                            <div
                              role="listitem"
                              className="we-deliver-categories-item w-dyn-item"
                            >
                              <div className="we-deliver-categories-item-text">
                                Recruiting services
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="we-deliver-expanded-bottom">
                  <div className="btns-wrapper">
                    <div className="slider-navigate-btns">
                      <a
                        id="slider-2-left-btn"
                        href="#"
                        className="box-wrapper btn left-arrow-btn w-inline-block"
                      >
                        <div className="buttonarrow left-arrow w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={12}
                            viewBox="0 0 16 12"
                            fill="none"
                          >
                            <path
                              d="M1.33301 5.3C0.946408 5.3 0.633008 5.6134 0.633008 6C0.633008 6.3866 0.946408 6.7 1.33301 6.7L1.33301 5.3ZM15.1613 6.49497C15.4347 6.22161 15.4347 5.77839 15.1613 5.50503L10.7065 1.05025C10.4332 0.776885 9.98996 0.776885 9.71659 1.05025C9.44323 1.32362 9.44323 1.76684 9.71659 2.0402L13.6764 6L9.71659 9.9598C9.44323 10.2332 9.44323 10.6764 9.71659 10.9497C9.98996 11.2231 10.4332 11.2231 10.7065 10.9497L15.1613 6.49497ZM1.33301 6.7L14.6663 6.7L14.6663 5.3L1.33301 5.3L1.33301 6.7Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                      </a>
                      <a
                        id="slider-2-right-btn"
                        href="#"
                        className="box-wrapper btn right-arrow-btn w-inline-block"
                      >
                        <div className="buttonarrow w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={12}
                            viewBox="0 0 16 12"
                            fill="none"
                          >
                            <path
                              d="M1.33301 5.3C0.946408 5.3 0.633008 5.6134 0.633008 6C0.633008 6.3866 0.946408 6.7 1.33301 6.7L1.33301 5.3ZM15.1613 6.49497C15.4347 6.22161 15.4347 5.77839 15.1613 5.50503L10.7065 1.05025C10.4332 0.776885 9.98996 0.776885 9.71659 1.05025C9.44323 1.32362 9.44323 1.76684 9.71659 2.0402L13.6764 6L9.71659 9.9598C9.44323 10.2332 9.44323 10.6764 9.71659 10.9497C9.98996 11.2231 10.4332 11.2231 10.7065 10.9497L15.1613 6.49497ZM1.33301 6.7L14.6663 6.7L14.6663 5.3L1.33301 5.3L1.33301 6.7Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                      </a>
                    </div>
                    <a href="#" className="box-wrapper btn roll-up w-button" />
                  </div>
                  <div className="details-btn-padding">
                    <a href="#" className="details-btn-wrapper w-inline-block">
                      <div className="details-btn-icon w-embed">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={18}
                          height={22}
                          viewBox="0 0 18 22"
                          fill="none"
                        >
                          <path
                            d="M17 5L0.999999 5"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M13 11L1 11"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M15 17H0.999999"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <div className="details-btn">Details</div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              id="third-slider-btns"
              className="slider-btns third-slider-btns"
            >
              <div className="slider-navigate-btns third-slider-btns">
                <a
                  id="slider-3-left-btn"
                  href="#"
                  className="box-wrapper btn left-arrow-btn w-inline-block"
                >
                  <div className="buttonarrow left-arrow w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={12}
                      viewBox="0 0 16 12"
                      fill="none"
                    >
                      <path
                        d="M1.33301 5.3C0.946408 5.3 0.633008 5.6134 0.633008 6C0.633008 6.3866 0.946408 6.7 1.33301 6.7L1.33301 5.3ZM15.1613 6.49497C15.4347 6.22161 15.4347 5.77839 15.1613 5.50503L10.7065 1.05025C10.4332 0.776885 9.98996 0.776885 9.71659 1.05025C9.44323 1.32362 9.44323 1.76684 9.71659 2.0402L13.6764 6L9.71659 9.9598C9.44323 10.2332 9.44323 10.6764 9.71659 10.9497C9.98996 11.2231 10.4332 11.2231 10.7065 10.9497L15.1613 6.49497ZM1.33301 6.7L14.6663 6.7L14.6663 5.3L1.33301 5.3L1.33301 6.7Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </a>
                <a
                  id="slider-3-right-btn"
                  href="#"
                  className="box-wrapper btn right-arrow-btn w-inline-block"
                >
                  <div className="buttonarrow w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={12}
                      viewBox="0 0 16 12"
                      fill="none"
                    >
                      <path
                        d="M1.33301 5.3C0.946408 5.3 0.633008 5.6134 0.633008 6C0.633008 6.3866 0.946408 6.7 1.33301 6.7L1.33301 5.3ZM15.1613 6.49497C15.4347 6.22161 15.4347 5.77839 15.1613 5.50503L10.7065 1.05025C10.4332 0.776885 9.98996 0.776885 9.71659 1.05025C9.44323 1.32362 9.44323 1.76684 9.71659 2.0402L13.6764 6L9.71659 9.9598C9.44323 10.2332 9.44323 10.6764 9.71659 10.9497C9.98996 11.2231 10.4332 11.2231 10.7065 10.9497L15.1613 6.49497ZM1.33301 6.7L14.6663 6.7L14.6663 5.3L1.33301 5.3L1.33301 6.7Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </a>
              </div>
            </div>
            <div className="skip-buttons">
              <div className="skip-btn-bottom">
                <div className="details-btn-skip">Skip</div>
                <div className="box-wrapper btn bottom-arrow-btn">
                  <div className="buttonarrow left-arrow w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={12}
                      viewBox="0 0 16 12"
                      fill="none"
                    >
                      <path
                        d="M1.33301 5.3C0.946408 5.3 0.633008 5.6134 0.633008 6C0.633008 6.3866 0.946408 6.7 1.33301 6.7L1.33301 5.3ZM15.1613 6.49497C15.4347 6.22161 15.4347 5.77839 15.1613 5.50503L10.7065 1.05025C10.4332 0.776885 9.98996 0.776885 9.71659 1.05025C9.44323 1.32362 9.44323 1.76684 9.71659 2.0402L13.6764 6L9.71659 9.9598C9.44323 10.2332 9.44323 10.6764 9.71659 10.9497C9.98996 11.2231 10.4332 11.2231 10.7065 10.9497L15.1613 6.49497ZM1.33301 6.7L14.6663 6.7L14.6663 5.3L1.33301 5.3L1.33301 6.7Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="skip-btn-top">
                <div className="details-btn-skip">Skip</div>
                <div className="box-wrapper btn top-arrow-btn">
                  <div className="buttonarrow left-arrow w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={12}
                      viewBox="0 0 16 12"
                      fill="none"
                    >
                      <path
                        d="M1.33301 5.3C0.946408 5.3 0.633008 5.6134 0.633008 6C0.633008 6.3866 0.946408 6.7 1.33301 6.7L1.33301 5.3ZM15.1613 6.49497C15.4347 6.22161 15.4347 5.77839 15.1613 5.50503L10.7065 1.05025C10.4332 0.776885 9.98996 0.776885 9.71659 1.05025C9.44323 1.32362 9.44323 1.76684 9.71659 2.0402L13.6764 6L9.71659 9.9598C9.44323 10.2332 9.44323 10.6764 9.71659 10.9497C9.98996 11.2231 10.4332 11.2231 10.7065 10.9497L15.1613 6.49497ZM1.33301 6.7L14.6663 6.7L14.6663 5.3L1.33301 5.3L1.33301 6.7Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="initial-preloader">
          <div className="init-wrapper-content">
            <img
              src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67541aaf13f571f3ecf19768_logoMark-256.png"
              loading="lazy"
              alt=""
              className="init-wrapper-img"
            />
            <div className="text-12 opacity-60">
              Good things take time… almost there!
            </div>
            <div id="loader-counter" className="init-wrapper-counter">
              28
            </div>
          </div>
        </div>
        <div className="embeded-scripts w-embed w-script"></div>
        <div className="preloader">
          <div className="preloader-body">
            <img
              src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/6753530469cac7de3c807562_logoMark.svg"
              loading="lazy"
              alt=""
            />
            <div className="preloader-text">
              Adding motion to make your designs dance.
            </div>
            <div className="preloader-counter">
              <div className="text-block-2">28</div>
            </div>
          </div>
        </div>
        <div id="start-sections-wrapper" className="start-sections-wrapper">
          <div className="start-sections-sticky">
            <div className="section welcome">
              <header data-wf--header--variant="base" className="header">
                <a href="#" className="w-inline-block">
                  <img
                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67574c709db839823390fadd_mark-end.svg"
                    loading="lazy"
                    width={32}
                    height={32}
                    alt=""
                    className="mob-logo"
                  />
                  <div className="logo-tablet-desktop w-embed">
                    <svg
                      width={154}
                      height={40}
                      viewBox="0 0 154 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M19.8157 5C11.7475 5 5.20589 11.715 5.20589 20C5.20589 28.2838 11.7475 35 19.8157 35C27.884 35 34.4256 28.2838 34.4256 20C34.4256 11.715 27.884 5 19.8157 5ZM19.8158 37.5C10.4021 37.5 2.77091 29.6625 2.77091 20C2.77091 10.335 10.4021 2.5 19.8158 2.5C29.2269 2.5 36.8606 10.335 36.8606 20C36.8606 29.6625 29.2269 37.5 19.8158 37.5ZM19.8157 0C9.05802 0 0.335938 8.95375 0.335938 20C0.335938 31.045 9.05802 40 19.8157 40C30.5735 40 39.2956 31.045 39.2956 20C39.2956 8.95375 30.5735 0 19.8157 0Z"
                        fill="#DE2F2D"
                      />
                      <path
                        d="M141.75 13.1211H137.844V26.6695H140.053V14.8855L143.515 26.6695H146.875L150.319 14.8896V26.6695H152.528V13.1211H148.695L145.223 25.3801L141.75 13.1211Z"
                        fill="currentColor"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M129.898 13.1211H124.797V26.6695H127.061V21.4444H129.438C129.836 21.4444 130.138 21.4881 130.351 21.5688L130.353 21.5695C130.575 21.6489 130.764 21.7911 130.922 21.9999L130.927 22.0058C131.099 22.2065 131.29 22.5274 131.496 22.9762L133.276 26.6695H135.886L133.882 22.7515C133.465 21.9339 133.118 21.3515 132.839 21.0132C132.669 20.7992 132.479 20.6285 132.269 20.5029C133.185 20.3585 133.893 20.0082 134.38 19.4403C134.955 18.7714 135.237 17.8972 135.237 16.8301C135.237 15.4773 134.77 14.5047 133.816 13.9488C132.884 13.3925 131.573 13.1211 129.898 13.1211ZM127.061 19.5345V15.1442H129.898C130.628 15.1442 131.211 15.2006 131.651 15.3104C132.081 15.4177 132.411 15.6301 132.649 15.9448L132.651 15.9466C132.883 16.2419 133.009 16.699 133.009 17.3394C133.009 17.966 132.883 18.4248 132.649 18.7339L132.647 18.7363C132.422 19.0483 132.093 19.2607 131.651 19.3683C131.211 19.4782 130.628 19.5345 129.898 19.5345H127.061Z"
                        fill="currentColor"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M116.025 12.9102C114.732 12.9102 113.601 13.2103 112.636 13.815C111.672 14.4187 110.934 15.2542 110.422 16.3185C109.911 17.3814 109.656 18.5701 109.656 19.8824C109.656 21.2071 109.911 22.4022 110.422 23.4652C110.934 24.5167 111.672 25.3521 112.635 25.9681C113.6 26.5728 114.732 26.8735 116.025 26.8735C117.317 26.8735 118.443 26.5734 119.396 25.9683C120.358 25.3522 121.091 24.5169 121.591 23.4648C122.102 22.4019 122.356 21.2069 122.356 19.8824C122.356 18.5704 122.102 17.3818 121.591 16.3191C121.091 15.2544 120.358 14.4188 119.395 13.815C118.43 13.2104 117.305 12.9102 116.025 12.9102ZM112.959 16.2638C113.654 15.3813 114.669 14.9333 116.025 14.9333C117.368 14.9333 118.377 15.381 119.072 16.2638C119.772 17.1535 120.128 18.3553 120.128 19.8824C120.128 21.4224 119.772 22.6303 119.072 23.5198C118.389 24.4016 117.38 24.8504 116.025 24.8504C114.669 24.8504 113.654 24.4025 112.96 23.5202C112.259 22.6177 111.902 21.4093 111.902 19.8824C111.902 18.3553 112.259 17.1535 112.959 16.2638Z"
                        fill="currentColor"
                      />
                      <path
                        d="M107.94 13.1211H98.9141V26.6695H101.123V21.2935H107.223V19.327H101.123V15.1065H107.94V13.1211Z"
                        fill="currentColor"
                      />
                      <path
                        d="M96.9031 13.1211H85.875V15.1065H90.2844V26.6695H92.4937V15.1065H96.9031V13.1211Z"
                        fill="currentColor"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M81.7303 13.1211H78.0095L73.5547 26.6695H75.8513L77.4497 21.7651H82.2533L83.8517 26.6695H86.1664L81.7303 13.1211ZM81.6025 19.7797H78.101L79.8601 14.4131L81.6025 19.7797Z"
                        fill="currentColor"
                      />
                      <path
                        d="M65.8812 13.1211H63.6719V25.2618C63.6719 25.6997 63.7887 26.0561 64.0382 26.3122L64.0407 26.3147C64.2905 26.5569 64.6366 26.6695 65.0613 26.6695H71.918V24.6652H65.8812V13.1211Z"
                        fill="currentColor"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M55.8875 13.1211H51.7422V26.6695H53.9515V22.331H55.8875C57.7471 22.331 59.1501 21.9904 60.075 21.2881C61.0243 20.5767 61.4842 19.3733 61.4842 17.7166C61.4842 16.0604 61.0245 14.8627 60.0745 14.1636C59.1496 13.4616 57.7468 13.1211 55.8875 13.1211ZM53.9515 20.3456V15.1065H55.961C57.0907 15.1065 57.9206 15.2943 58.4676 15.6527C58.9924 15.9967 59.2749 16.6667 59.2749 17.7166C59.2749 18.766 58.9926 19.4436 58.4663 19.8002C57.9323 20.1577 57.1034 20.3456 55.961 20.3456H53.9515Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </a>
                <a
                  id="say-hello"
                  href="#"
                  className="header-link hidden w-button"
                >
                  Say Hello
                </a>
                <a href="mailto:hi@plat4m.com" className="header-link">
                  Say Hello
                </a>
              </header>
              <div
                data-w-id="0ab1b995-3718-72c7-95af-14b78f6a5b45"
                className="first-slider-300vh-wrapper-tablet"
              >
                <div className="first-slider-mob-sticky">
                  <div ref={aboveRef} id="welcome-text" className="container container-big">
                    <div className="hero-content-wrapper">
                      <div className="award-winning-title">
                        <div
                          id="award-winning-lottie-wrapper"
                          className="award-winning-lottie-wrapper"
                        />
                      </div>
                      <div className="home-h1-wrapper">
                        <h1
                          text-split=""
                          className="text-100-110 we-got-your-covered heading-without-sound"
                        >
                          Welcome! <br />
                          From designers to developers, we've got you covered.
                        </h1>
                        <div
                          chars-split=""
                          className="text-100-110 we-got-your-covered-absolute heading-with-sound"
                        >
                          Welcome! <br />
                          From designers to developers, we've got you covered.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div ref={sectionRef} className="horizontal-scroll-section">
                  <div
                    data-w-id="2e67e6e8-fe9d-3b03-03ba-5683c6095152"
                    className="first-slider-width-wrapper-desktop"
                  >
                    <div
                      id="first-slider-sec"
                      className="slider-wrapper first-slider-sticky"
                    >
                      <div className="welcome-slider-sec">
                        <div
                          id="welcome-slider-wrapper"
                          data-w-id="48d11be2-0b9c-40dd-4c9e-82459e85a95f"
                          className="welcome-slider-wrapper"
                        >
                          <div className="container">
                            <div className="awards-slider-wrapper">
                              <div className="first-slider">
                                <div ref={trackRef} className="first-slider-items">
                                  <div className="swiper-slide awards-slide">
                                    <div
                                      data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6823861bbf033cf0b7090529_Standard_Mode_the_man_blink_with_one_eye%20%281%29-poster-00001.jpg"
                                      data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6823861bbf033cf0b7090529_Standard_Mode_the_man_blink_with_one_eye%20%281%29-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6823861bbf033cf0b7090529_Standard_Mode_the_man_blink_with_one_eye%20%281%29-transcode.webm"
                                      data-autoplay="true"
                                      data-loop="true"
                                      data-wf-ignore="true"
                                      className="slider-video w-background-video w-background-video-atom"
                                    >
                                      <video
                                        id="5644396b-cf16-5d90-4444-4f59ac26d537-video"
                                        autoPlay 
                                        loop
                                        style={{
                                          backgroundImage:
                                            'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6823861bbf033cf0b7090529_Standard_Mode_the_man_blink_with_one_eye%20%281%29-poster-00001.jpg")'
                                        }}
                                        muted
                                        playsInline
                                        data-wf-ignore="true"
                                        data-object-fit="cover"
                                      >
                                        <source
                                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6823861bbf033cf0b7090529_Standard_Mode_the_man_blink_with_one_eye%20%281%29-transcode.mp4"
                                          data-wf-ignore="true"
                                        />
                                        <source
                                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6823861bbf033cf0b7090529_Standard_Mode_the_man_blink_with_one_eye%20%281%29-transcode.webm"
                                          data-wf-ignore="true"
                                        />
                                      </video>
                                    </div>
                                    <div className="awards-slider-text">
                                      Made by humans.
                                    </div>
                                  </div>
                                  <div className="swiper-slide awards-slide">
                                    <div className="awards-slide-main-image">
                                      <img
                                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big.webp"
                                        loading="lazy"
                                        sizes="(max-width: 2346px) 100vw, 2346px"
                                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big-p-1600.webp 1600w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big-p-2000.webp 2000w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204dd3110a6fca214fbd_img-2-big.webp 2346w"
                                        alt=""
                                        className="slider-image mob-hide"
                                      />
                                      <img
                                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204d902a02fd0b5f82d9_img-2.webp"
                                        loading="lazy"
                                        sizes="100vw"
                                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204d902a02fd0b5f82d9_img-2-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f204d902a02fd0b5f82d9_img-2.webp 680w"
                                        alt=""
                                        className="slider-image mob-show"
                                      />
                                    </div>
                                    <div className="awards-slider-text text-left">
                                      Built to deliver.
                                    </div>
                                  </div>
                                  <div className="swiper-slide awards-slide black-slide">
                                    <div className="awards-slider-text">
                                      Two decades of mastery
                                    </div>
                                    <div
                                      data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83562e5b8c350cf4ce56_red%20anim%201%20loop-poster-00001.jpg"
                                      data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83562e5b8c350cf4ce56_red%20anim%201%20loop-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83562e5b8c350cf4ce56_red%20anim%201%20loop-transcode.webm"
                                      data-autoplay="false"
                                      data-loop="false"
                                      data-wf-ignore="true"
                                      id="two-decades-of-mastery-video"
                                      className="slider-video vertical-video two-decades-of-mastery-video w-background-video w-background-video-atom"
                                    >
                                      <video
                                        id="e107161b-c96a-9d44-0c60-77173fcf010e-video"
                                        style={{
                                          backgroundImage:
                                            'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83562e5b8c350cf4ce56_red%20anim%201%20loop-poster-00001.jpg")'
                                        }}
                                        muted=""
                                        playsInline=""
                                        data-wf-ignore="true"
                                        data-object-fit="cover"
                                      >
                                        <source
                                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83562e5b8c350cf4ce56_red%20anim%201%20loop-transcode.mp4"
                                          data-wf-ignore="true"
                                        />
                                        <source
                                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83562e5b8c350cf4ce56_red%20anim%201%20loop-transcode.webm"
                                          data-wf-ignore="true"
                                        />
                                      </video>
                                    </div>
                                  </div>
                                  <div className="swiper-slide awards-slide">
                                    <div className="awards-slide-main-image">
                                      <img
                                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213f5fe649b15d7aafc9_img-4-big.webp"
                                        loading="lazy"
                                        sizes="(max-width: 1758px) 100vw, 1758px"
                                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213f5fe649b15d7aafc9_img-4-big-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213f5fe649b15d7aafc9_img-4-big-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213f5fe649b15d7aafc9_img-4-big-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213f5fe649b15d7aafc9_img-4-big-p-1600.webp 1600w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213f5fe649b15d7aafc9_img-4-big.webp 1758w"
                                        alt=""
                                        className="slider-image mob-hide"
                                      />
                                      <img
                                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213e773d99cf5844fc9a_img-4-small.webp"
                                        loading="lazy"
                                        sizes="100vw"
                                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213e773d99cf5844fc9a_img-4-small-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680f213e773d99cf5844fc9a_img-4-small.webp 680w"
                                        alt=""
                                        className="slider-image mob-show"
                                      />
                                    </div>
                                    <div className="awards-slider-text text-left">
                                      Technology <br />
                                      with purpose.
                                    </div>
                                  </div>
                                  <div className="swiper-slide awards-slide">
                                    <div
                                      data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83972e5b8c350cf4ec25_MOCKUP%20%20-%20TRUSTED%20WORLDWIDE%20webm-poster-00001.jpg"
                                      data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83972e5b8c350cf4ec25_MOCKUP%20%20-%20TRUSTED%20WORLDWIDE%20webm-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83972e5b8c350cf4ec25_MOCKUP%20%20-%20TRUSTED%20WORLDWIDE%20webm-transcode.webm"
                                      data-autoplay="false"
                                      data-loop="true"
                                      data-wf-ignore="true"
                                      className="slider-video w-background-video w-background-video-atom"
                                    >
                                      <video
                                        id="03ea81ae-6afc-d21d-d9a4-bfabf98d0e00-video"
                                        loop=""
                                        style={{
                                          backgroundImage:
                                            'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83972e5b8c350cf4ec25_MOCKUP%20%20-%20TRUSTED%20WORLDWIDE%20webm-poster-00001.jpg")'
                                        }}
                                        muted=""
                                        playsInline=""
                                        data-wf-ignore="true"
                                        data-object-fit="cover"
                                      >
                                        <source
                                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83972e5b8c350cf4ec25_MOCKUP%20%20-%20TRUSTED%20WORLDWIDE%20webm-transcode.mp4"
                                          data-wf-ignore="true"
                                        />
                                        <source
                                          src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f83972e5b8c350cf4ec25_MOCKUP%20%20-%20TRUSTED%20WORLDWIDE%20webm-transcode.webm"
                                          data-wf-ignore="true"
                                        />
                                      </video>
                                    </div>
                                    <div className="awards-slider-text text-left">
                                      <strong>Trusted</strong>‍<br />‍
                                      <strong>worldwide.</strong>
                                    </div>
                                  </div>
                                  <div className="swiper-slide awards-slide">
                                    <div className="awards-slide-main-image">
                                      <div
                                        data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F682385caf4f931987f13fc05_Standard_Mode_the_man_winks_with_one_eye-poster-00001.jpg"
                                        data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F682385caf4f931987f13fc05_Standard_Mode_the_man_winks_with_one_eye-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F682385caf4f931987f13fc05_Standard_Mode_the_man_winks_with_one_eye-transcode.webm"
                                        data-autoplay="false"
                                        data-loop="true"
                                        data-wf-ignore="true"
                                        className="slider-video w-background-video w-background-video-atom"
                                      >
                                        <video
                                          id="99bdee1c-d35b-0715-c35b-e099090e5544-video"
                                          loop=""
                                          style={{
                                            backgroundImage:
                                              'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F682385caf4f931987f13fc05_Standard_Mode_the_man_winks_with_one_eye-poster-00001.jpg")'
                                          }}
                                          muted=""
                                          playsInline=""
                                          data-wf-ignore="true"
                                          data-object-fit="cover"
                                        >
                                          <source
                                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F682385caf4f931987f13fc05_Standard_Mode_the_man_winks_with_one_eye-transcode.mp4"
                                            data-wf-ignore="true"
                                          />
                                          <source
                                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F682385caf4f931987f13fc05_Standard_Mode_the_man_winks_with_one_eye-transcode.webm"
                                            data-wf-ignore="true"
                                          />
                                        </video>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
            {/* <div ref={spacerRef} className="horizontal-scroll-spacer" /> */}
            <div id="to-put-is-simply-section" className="section py-16">
              <div className="container">
                <div className="red-banner">
                  <div className="relative red-banner-text">
                    <div className="text-70-125 heading-without-sound">
                      To put it simply, you can rent our talented experts or an
                      entire team on a short-term or long-term basis to help you
                      design, build, and launch your project.
                    </div>
                    <div
                      chars-split=""
                      className="text-70-125 heading-with-sound to-put-it-simply"
                    >
                      To put it simply, you can rent our talented experts or an
                      entire team on a short-term or long-term basis to help you
                      design, build, and launch your project.
                    </div>
                  </div>
                  <div
                    data-w-id="4f82c991-1c7f-4c14-e60d-6c89dc8a5da5"
                    className="red-banner-slider-wrapper animate-infinite-scroll"
                  >
                    <div className="red-banner-slider-container">
                      <div className="red-banner-slider">
                        <div>UX Design.</div>
                        <div>Visual Design.</div>
                        <div>Motion Design.</div>
                        <div>Branding.</div>
                        <div>Prototyping</div>
                        <div>Visual Front-End Development.</div>
                        <div>Back-End Development.</div>
                        <div>AI Integration.</div>
                        <div>Motion Design.</div>
                      </div>
                      <div className="red-banner-slider">
                        <div>UX Design.</div>
                        <div>Visual Design.</div>
                        <div>Motion Design.</div>
                        <div>Branding.</div>
                        <div>Prototyping</div>
                        <div>Visual Front-End Development.</div>
                        <div>Back-End Development.</div>
                        <div>AI Integration.</div>
                        <div>Motion Design.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="main-video-section" className="video-section-wrapper">
          <div className="video-section">
            <div className="container main-video-container">
              <div id="main-video" className="video-wrapper">
                <div ref={mediaRef} className="video-content">
                  <img
                    src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/680a901d8a13f1e5fde2ad43_Rectangle%202998.webp"
                    loading="lazy"
                    width={3072}
                    alt=""
                    className="video-image"
                  />
                  <div className="main-bg-video w-embed w-iframe">
                    <div
                      style={{
                        position: "absolute",
                        paddingTop: "56.25%",
                        height: "100%",
                        left: "50%",
                        aspectRatio: "16 / 8",
                        transform: "translate(-50%, 0)"
                      }}
                    >
                      <iframe
                        src="https://customer-j8bvl4tyugwnzh2g.cloudflarestream.com/f68d781761ff209c18f71171d7182b7b/iframe?muted=true&controls=false&loop=true&poster=https%3A%2F%2Fcustomer-j8bvl4tyugwnzh2g.cloudflarestream.com%2Ff68d781761ff209c18f71171d7182b7b%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600"
                        
                        style={{
                          border: "none",
                          position: "absolute",
                          top: 0,
                          left: 0,
                          height: "100%",
                          width: "100%"
                        }}
                        allow="accelerometer; gyroscope; encrypted-media; picture-in-picture; autoplay;"
                        allowFullScreen="false"
                        id="stream-player-showreel"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section our-benefits">
          <div className="container container-big mob-48">
            <div className="our-benefits-content">
              <div className="content with-two-decades-head">
                <div className="relative">
                  <div
                    chars-split=""
                    className="text-70-125 heading-without-sound"
                  >
                    With two decades of experience, companies worldwide trusted
                    and hired us to handle various digital aspects of their
                    businesses.
                  </div>
                  <div
                    chars-split=""
                    className="text-70-125 heading-with-sound"
                  >
                    With two decades of experience, companies worldwide trusted
                    and hired us to handle various digital aspects of their
                    businesses.
                  </div>
                </div>
              </div>
              <div className="carditems-wrapper">
                <div className="carditems-columns">
                  <div className="collumn">
                    <div className="carditems-col-wrapper w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="carditem w-dyn-item">
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">1</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                Functional Web and Mobile Apps.
                              </div>
                              <div className="carditem-second-name">
                                Instead of frustration on repeat.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="carditem w-dyn-item">
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">2</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                Mindfully Structured Design Systems.
                              </div>
                              <div className="carditem-second-name">
                                Instead of aimlessly designed screens.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="carditem w-dyn-item">
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">3</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                Lovely Clickable Design Prototypes.
                              </div>
                              <div className="carditem-second-name">
                                Instead of boring design pitches.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div role="listitem" className="carditem w-dyn-item">
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">4</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                Awesome Minimum Viable Products - MVP.
                              </div>
                              <div className="carditem-second-name">
                                Instead of abstract plans and promises.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="collumn">
                    <div className="carditems-col-wrapper w-dyn-list">
                      <div role="list" className="w-dyn-items">
                        <div
                          role="listitem"
                          className="carditem col-2 w-dyn-item"
                        >
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">5</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                Efficient Automated Testing.
                              </div>
                              <div className="carditem-second-name">
                                Instead of time-consuming manual processes.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          role="listitem"
                          className="carditem col-2 w-dyn-item"
                        >
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">6</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                Memorable Branding.
                              </div>
                              <div className="carditem-second-name">
                                Instead of generic and overused templates.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          role="listitem"
                          className="carditem col-2 w-dyn-item"
                        >
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">7</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                AI-Powered Automations.
                              </div>
                              <div className="carditem-second-name">
                                Instead of manual, repetitive tasks.
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          role="listitem"
                          className="carditem col-2 w-dyn-item"
                        >
                          <div className="carditem-main">
                            <div className="flex">
                              <div className="text-48-m-gray">0</div>
                              <div className="text-48-m-gray">8</div>
                            </div>
                            <div className="relative carditem-text">
                              <div className="carditem-name">
                                And plenty of other invisible work.
                              </div>
                              <div className="carditem-second-name">
                                And plenty of other invisible work.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section _200_80 we-deliver-section">
          <div className="container container-big relative mob-48">
            <div className="text-140-100 heading-without-sound">
              We deliver.
              <br />
              Period.
            </div>
            <div chars-split="" className="text-140-100 heading-with-sound">
              We deliver.
              <br />
              Period.
            </div>
          </div>
        </div>
        <section className="section bg-white overflow-hidden we-deliver-slider-wrapper">
          <div className="slider-wrapper we-del-wrapper">
            <div className="we-deliver-sticky">
              <div ref={deliverWrapperRef} className="deliver-slider-wrapper">
                <div className="container">
                  <div className="deliver-slider-block">
                    <div
                      id="we-deliver-slider"
                      className="swiper medium-slider-wrapper w-dyn-list"
                    >
                      <div
                        role="list"
                        className="swiper-wrapper medium-slider w-dyn-items"
                        ref={sliderRef}
                        
                      >
                        <div
                          data-slug="greystone"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6825b958de60b014d54a1982_PortfolioCovers_01.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6825b958de60b014d54a1982_PortfolioCovers_01.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9747c2ab7c3b1369f9e4f_greystone-mobile.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f974819343b12e7559357c_greystone-logo.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="quan"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="9dcdb2ae-12c2-af36-595c-f381a2c6113e-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f973c8d584ef693a31aa0a_quan.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f973c8d584ef693a31aa0a_quan.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f973ce1d1c2b9134026b73_quan-mobile.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo w-dyn-bind-empty"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="unreal-estate"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6815ceb8544b7b5d0e5977b6_4dd66b0514a68ea1701f8abf2fec77a0f1af9446-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6815ceb8544b7b5d0e5977b6_4dd66b0514a68ea1701f8abf2fec77a0f1af9446-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6815ceb8544b7b5d0e5977b6_4dd66b0514a68ea1701f8abf2fec77a0f1af9446-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="5fc6cd26-4fbb-81b4-7081-d51a57b08ce9-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6815ceb8544b7b5d0e5977b6_4dd66b0514a68ea1701f8abf2fec77a0f1af9446-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6815ceb8544b7b5d0e5977b6_4dd66b0514a68ea1701f8abf2fec77a0f1af9446-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6815ceb8544b7b5d0e5977b6_4dd66b0514a68ea1701f8abf2fec77a0f1af9446-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9741b7159ba4441e9a0a6_unreal-estate.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9741b7159ba4441e9a0a6_unreal-estate.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9741e9b82a31e6dc655f4_real-est-mobile.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f974e50da238080339d9cc_unreal%20estate%20logo.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="select"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9751c4317c8d833978794_select.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9751c4317c8d833978794_select.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f975229730a127cbf4320c_select-mobile.png"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f975276203a023772aaee6_select%20logo.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="royal-caribbean"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f804300aa5aab28187940_ROYAL%20CARRIBEAN%20mp4-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f804300aa5aab28187940_ROYAL%20CARRIBEAN%20mp4-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f804300aa5aab28187940_ROYAL%20CARRIBEAN%20mp4-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="46cff230-5975-60c1-803e-2dec82f18e5c-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f804300aa5aab28187940_ROYAL%20CARRIBEAN%20mp4-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f804300aa5aab28187940_ROYAL%20CARRIBEAN%20mp4-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f804300aa5aab28187940_ROYAL%20CARRIBEAN%20mp4-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976a1521734b1f3f1e882_royal.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976a1521734b1f3f1e882_royal.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976ab93b7742967fca3a0_royal.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="reapp"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6825b9835095064b52f608aa_REAPP%20mp4-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6825b9835095064b52f608aa_REAPP%20mp4-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6825b9835095064b52f608aa_REAPP%20mp4-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="c5c14046-829a-c947-c83f-44b297a6d60d-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6825b9835095064b52f608aa_REAPP%20mp4-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6825b9835095064b52f608aa_REAPP%20mp4-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F6825b9835095064b52f608aa_REAPP%20mp4-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f975553d937286ae5647b9_reapp.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f975553d937286ae5647b9_reapp.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f975598bdfa23e9e8f351c_reapp-mobile.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo w-dyn-bind-empty"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="caribu"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f8006ed19e45df83d6a48_COVER%20CARIBU%20mp4-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f8006ed19e45df83d6a48_COVER%20CARIBU%20mp4-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f8006ed19e45df83d6a48_COVER%20CARIBU%20mp4-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="81036742-c312-7040-7832-586a0b3f7a42-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f8006ed19e45df83d6a48_COVER%20CARIBU%20mp4-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f8006ed19e45df83d6a48_COVER%20CARIBU%20mp4-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f8006ed19e45df83d6a48_COVER%20CARIBU%20mp4-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/680e40a18d4fd6f40d2f0988_cover.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/680e40a18d4fd6f40d2f0988_cover.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/680e40c7c5490e5100a23803_mobile%20(7).webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/680e40a611ae712d285f7a55_Calibru%20logo.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="corwin"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f801500c3fb2ba4750d54_CORWIN%20mp4-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f801500c3fb2ba4750d54_CORWIN%20mp4-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f801500c3fb2ba4750d54_CORWIN%20mp4-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="97efcbb5-16fe-dcd2-3a94-b76805cb83ba-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f801500c3fb2ba4750d54_CORWIN%20mp4-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f801500c3fb2ba4750d54_CORWIN%20mp4-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f801500c3fb2ba4750d54_CORWIN%20mp4-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67fa243aa218da79ca05e72f_corwin.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67fa243aa218da79ca05e72f_corwin.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67fa243c99ca2b9e1770cafb_corwin-mobile.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67fa245ecef29caba831ff5b_corwin-logo.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="spotify"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976ef87961e6e90771b27_spotify.png"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976ef87961e6e90771b27_spotify.png"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f977063d937286ae57e537_Spotify_logo_with_text%20(1)%201.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="petzey"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-richtext">
                              <div className="w-embed">
                                <div
                                  data-poster-url="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80137d041389f323141b_PETZEY%20mp4-poster-00001.jpg"
                                  data-video-urls="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80137d041389f323141b_PETZEY%20mp4-transcode.mp4,https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80137d041389f323141b_PETZEY%20mp4-transcode.webm"
                                  data-autoplay="false"
                                  data-loop="true"
                                  data-wf-ignore="true"
                                  className="w-background-video w-background-video-atom"
                                >
                                  <video
                                    id="09dc96aa-912c-904b-6710-176abc2e9ecd-video"
                                    loop=""
                                    style={{
                                      backgroundImage:
                                        'url("https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80137d041389f323141b_PETZEY%20mp4-poster-00001.jpg")'
                                    }}
                                    muted=""
                                    playsInline=""
                                    data-wf-ignore="true"
                                    data-object-fit="cover"
                                  >
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80137d041389f323141b_PETZEY%20mp4-transcode.mp4"
                                      data-wf-ignore="true"
                                    />
                                    <source
                                      src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80137d041389f323141b_PETZEY%20mp4-transcode.webm"
                                      data-wf-ignore="true"
                                    />
                                  </video>
                                </div>
                              </div>
                            </div>
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f97666645b6d5692589f65_petzey.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f97666645b6d5692589f65_petzey.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-condition-invisible w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f9768009cefe972469c115_petzey-logo.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="skipcash"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976c3c4d71888390a91b7_skipcash.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f976c3c4d71888390a91b7_skipcash.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo w-dyn-bind-empty"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="tatra-banka"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f97623645b6d56925860d1_tatra-banka.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/67f97623645b6d56925860d1_tatra-banka.webp"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo w-dyn-bind-empty"
                            />
                          </div>
                        </div>
                        <div
                          data-slug="technical-slide"
                          role="listitem"
                          className="swiper-slide slide-medium we-deliver-slide w-dyn-item"
                        >
                          <div className="deliver-slide-images-wrapper">
                            <div className="deliver-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-hide w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              alt=""
                              className="slider-image mob-show w-dyn-bind-empty"
                            />
                            <img
                              src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                              loading="eager"
                              width="Auto"
                              alt=""
                              className="slider-center-logo w-dyn-bind-empty"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="we-collaborate-section"
          className="section _200_80 bg-black"
        >
          <div className="container">
            <div className="relative we-collaborate-head">
              <div chars-split="" className="text-80-125 heading-without-sound">
                <span className="text-meduim-gray">
                  We're not just about flashy logos. We collaborate with anyone
                  who values high quality – from local startups to global
                  giants.
                </span>
              </div>
              <div
                chars-split=""
                className="text-80-125 heading-with-sound flashy-logos"
              >
                <span>
                  We're not just about flashy logos. We collaborate with anyone
                  who values high quality – from local startups to global
                  giants.
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="section pt-32 bg-black we-coll-items">
          <div className="container relative">
            <div
              id="collaborate-items"
              className="carditems-wrapper collaborate-items"
            >
              <div className="collaborate-list-wrapper first-list w-dyn-list">
                <div
                  role="list"
                  className="carditems-columns-layout w-dyn-items"
                >
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">101 Financial</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Abode Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Amrop</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Belgium</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">AnswerForce</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United Kingdom
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Apple</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">AtomicVest</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">AVON</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">BEKO</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Bell Textron</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Best response strategies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">BigScoots</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">BMoxi</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">BOARDING PATH</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Canada</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Bro Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Qatar</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Cardknox Development
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Careem</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United Arab Emirates
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Carema App Motors Agency
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Saudi Arabia
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Caribu​</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Caribu</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">ČEZ</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Czech Republic
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Citylife Information
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">China</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Corwin</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">ČSOB</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Czech Republic
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Dazzle AG</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Switzerland
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">DealBinder</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Dorsia.io</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">endow.us</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Singapore
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">ESSOX</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Czech Republic
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">Etnetera</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Czech Republic
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary with-last-border w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Fantasy Interactive
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="collaborate-list-wrapper w-dyn-list">
                <div
                  role="list"
                  className="carditems-columns-layout last-card-items w-dyn-items"
                >
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Fanvest</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Fanvest Wagering Exchange
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Felix Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Canada</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Full Creative</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Gartner</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Greystone</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Helpa</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">HP</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Kohler</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Košík.cz</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Czech Republic
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Kult App</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">India</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">LEAFWAY</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">LG Electronics</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Lillii RNB</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Saudi Arabia
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Lilly AlAzhar trading
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Saudi Arabia
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Mabaat Hospitality
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Saudi Arabia
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Mammoth Media</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Mattel</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">MRKT</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">MyHealth</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Nationwide Appraisal Network
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Neural DSP Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Finland</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">OKCoin</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Optum</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Pause</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Malta</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Petzey</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Petzey Technology
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Pricewise</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Prolly Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">PRSPR</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Radix DLT</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United Kingdom
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">RealVNC</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United Kingdom
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">RESCO</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Robin Spencer Consulting
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Rocket Financial
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Samsung</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Shiba Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">SkySelect</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">SmartWealth</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Switzerland
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">SOLA</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Sponsor.Online</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Switzerland
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Spotify</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Sweden</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Startitup</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">STEAM Role</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Storyflow</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Canada</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Streetography</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">SWAPI</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United Kingdom
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Takeoff Interactive
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">TALENT SQUARE</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Tatra Banka</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      The Capital Group
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">The Chefz</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Saudi Arabia
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      The trust path company
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        Saudi Arabia
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Thirdwealth International
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">TNNS</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Travitor Media</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">TRIPSY</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Unedo</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">UNICONSULT</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Spain</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Union</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Vacatuner</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Vault Verify</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Vcheck Global</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">
                        United States
                      </div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">WearLinq</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Canada</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">
                      Whitestein Technologies
                    </div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Slovakia</div>
                    </div>
                  </div>
                  <div
                    role="listitem"
                    className="carditem secondary w-dyn-item"
                  >
                    <div className="text-base-regular-100">Young’s Limited</div>
                    <div className="carditem-country-and-industry">
                      <div className="text-base-16-180 uppercase">Jamaica</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              id="collaboration-gradient"
              className="black-linear collaboration-gradient"
            />
            <div id="collaborations-click-trigger" className="click-overlay" />
          </div>
        </section>
        <section
          id="real-stories-section"
          className="section _200_80 bg-black real-stories"
        >
          <div className="container container-big mob-48">
            <div className="relative real-stories-head">
              <div className="heading-without-sound">
                <h2
                  chars-split=""
                  className="text-140-100 text-white mob-text-50"
                >
                  Real stories,
                  <br />
                  <span className="real-results-span">real results.</span>
                </h2>
              </div>
              <div className="heading-with-sound">
                <p
                  chars-split=""
                  className="text-140-100 text-white mob-text-50 real-stories-anim"
                >
                  Real stories,
                  <br />
                  <span className="real-results-span">real results.</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <div
        
          id="real-stories-slider-section"
          className="section bg-black real-results-section we-deliver-slider-wrapper"
        >
          <div className="real-result-slider-wrapper">
            <div  ref={realStoriesWrapperRef}
              className="real-result-slider-sticky">
              <div className="real-result-slider-block-wrapper">
                <div className="container">
                  <div className="real-result-slider-block">
                    <div
                      id="real-stories-slider"
                      className="swiper medium-slider-wrapper real-result-swiper w-dyn-list"
                    >
                      <div
                  
                        role="list"
                        className="swiper-wrapper medium-slider w-dyn-items"
                      >
                        <div
                          audio-id="caribu-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271ff54b56d89f5703f49f_content%201.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Alvaro Sabido
                              </div>
                              <div className="story-author-company">
                                Founder, Caribu
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                The team’s enthusiasm for and dedication to the
                                project were obvious. They set up an efficient
                                workflow, completed tasks within the day, and
                                always delivered exceptional work.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                The team’s enthusiasm for and dedication to the
                                project were obvious. They set up an efficient
                                workflow, completed tasks within the day, and
                                always delivered exceptional work.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="resco-net-audio"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c%2F681f80348fd2cc3a69d54e64_COVER%20QUAN%20mp4-poster-00001.jpg"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272000a561f7e62720f8e1_content%202.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Zuzana Barinková
                              </div>
                              <div className="story-author-company">
                                Product Manager, Resco.net
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                We really appreciate the responsiveness and
                                guidance throughout the entire project.
                                Furthermore, the team’s expertise and experience
                                in this field have made for a remarkable ongoing
                                partnership.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                We really appreciate the responsiveness and
                                guidance throughout the entire project.
                                Furthermore, the team’s expertise and experience
                                in this field have made for a remarkable ongoing
                                partnership.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="wearlinq-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/6827200935b4bf8037944756_content%203.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Konrad Morzkowski
                              </div>
                              <div className="story-author-company">
                                CEO, Wearlinq
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                Their design skills are excellent, but their
                                turnaround time is what sets PLATFORM apart.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                Their design skills are excellent, but their
                                turnaround time is what sets PLATFORM apart.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="real-vnc-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68271feffce5503ec224496a_content%204.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Adam Greenwood-Byrne
                              </div>
                              <div className="story-author-company">
                                CEO, RealVNC
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                They're a unique player in this space and I
                                wouldn't hesitate to work with them again.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                They're a unique player in this space and I
                                wouldn't hesitate to work with them again.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="skipcash-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682720e45b1a96d618d85bd5_content%205.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Mohammed Aldelaimi
                              </div>
                              <div className="story-author-company">
                                Co-Founder, SkipCash
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                They actively engage with us, which
                                differentiates us from other companies. We feel
                                like partners now.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                They actively engage with us, which
                                differentiates us from other companies. We feel
                                like partners now.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="financial-literacy-app-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682722c1e32922d55c34788a_content%206.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Maxine Ryan
                              </div>
                              <div className="story-author-company">
                                Founder, Financial Literacy App
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                They were hyper-focused and diligent and stood
                                out for their attention to detail.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                They were hyper-focused and diligent and stood
                                out for their attention to detail.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="sports-investment-app-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272305ffe3c2852acbe7c5_content%207.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                John V. Culver
                              </div>
                              <div className="story-author-company">
                                CEO, Sports Investment App
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                The clean, modern design arrived on time and met
                                praise from internal and external stakeholders.
                                Timely delivery, technical expertise, and
                                professionalism are hallmarks of PLATFORM’s
                                work.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                The clean, modern design arrived on time and met
                                praise from internal and external stakeholders.
                                Timely delivery, technical expertise, and
                                professionalism are hallmarks of PLATFORM’s
                                work.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="leaf-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/682723438244284e23c48925_content%208.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Michal Kovacs
                              </div>
                              <div className="story-author-company">
                                Co-founder, LEAF
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                They were able to do work that our IT team told
                                us was impossible.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                They were able to do work that our IT team told
                                us was impossible.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                        <div
                          audio-id="corvin-audio-id"
                          role="listitem"
                          className="swiper-slide slide-medium real-res-slide w-dyn-item"
                        >
                          <img
                            src="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209.webp"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-500.webp 500w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-800.webp 800w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-1080.webp 1080w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-1600.webp 1600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-2000.webp 2000w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-2600.webp 2600w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209-p-3200.webp 3200w, https://cdn.prod.website-files.com/6754363d05f36c5dddc95695/68272380ccd07135e49c67c6_content%209.webp 3360w"
                            className="slider-image"
                          />
                          <div className="story-author">
                            <div>
                              <img
                                src="https://cdn.prod.website-files.com/plugins/Basic/assets/placeholder.60f9b1840c.svg"
                                loading="lazy"
                                alt=""
                                className="author-ava w-condition-invisible w-dyn-bind-empty"
                              />
                              <div className="author-ava-placeholder" />
                            </div>
                            <div className="story-author-details">
                              <div className="story-author-name">
                                Michal Hajek
                              </div>
                              <div className="story-author-company">
                                Head of Marketing, CORWIN
                              </div>
                            </div>
                          </div>
                          <div className="real-result-comment-wrapper">
                            <div className="real-result-comment">
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-without-sound"
                              >
                                PLATFORM offered a highly professional, prompt,
                                and patient team. Honest and creative from start
                                to finish.
                              </div>
                              <div
                                chars-split=""
                                className="real-result-comment-text heading-with-sound"
                              >
                                PLATFORM offered a highly professional, prompt,
                                and patient team. Honest and creative from start
                                to finish.
                              </div>
                            </div>
                          </div>
                          <div className="real-res-slide-bg-video w-condition-invisible w-dyn-bind-empty w-richtext" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="from-humans-wrapper" className="from-humans-wrapper">
          <div className="section _200_80 bg-black from-humans">
            <div className="container container-big mob-48">
              <div className="relative from-humans-heading">
                <div className="heading-without-sound">
                  <h2
                    chars-split=""
                    className="text-140-100 text-white mob-text-50"
                  >
                    From humans
                    <br />
                    <span className="to-humans-span">to humans.</span>
                  </h2>
                </div>
                <div className="heading-with-sound">
                  <p
                    chars-split=""
                    className="text-140-100 text-white mob-text-50 from-humans-anim-text"
                  >
                    From humans
                    <br />
                    <span className="to-humans-span">to humans.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            id="from-humans-desc"
            className="section py-16 bg-black from-hum-second"
          >
            <div className="container container-big mob-48">
              <div className="relative">
                <div className="from-humans-text-wrapper">
                  <div className="heading-without-sound">
                    <div
                      chars-split=""
                      text-split=""
                      className="text-64-125 text-base-gray"
                    >
                      We're real people dedicated to helping others achieve
                      great things. We value and respect everyone we work with,
                      and we're grateful that what we love doing also pays our
                      bills.
                    </div>
                  </div>
                  <div className="heading-with-sound">
                    <div chars-split="" className="text-64-125 text-base-gray">
                      We're real people dedicated to helping others achieve
                      great things. We value and respect everyone we work with,
                      and we're grateful that what we love doing also pays our
                      bills.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="section pt-32 bg-black core-principle">
            <div className="scrollable-sticky-wrapper">
              <div className="scrollable-sticky-childrens">
                <div className="container scrollable-container">
                  <div className="scrollable-body">
                    <div className="scrollable-screen-1">
                      <div className="scrollable-column-1">
                        <div className="scroll-image-wrapper-1 scene-1-img">
                          <img
                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f6d286c19f6c06463c3_team-img-1.webp"
                            loading="eager"
                            sizes="(max-width: 1600px) 100vw, 1600px"
                            srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f6d286c19f6c06463c3_team-img-1-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f6d286c19f6c06463c3_team-img-1-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f6d286c19f6c06463c3_team-img-1-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f6d286c19f6c06463c3_team-img-1.webp 1600w"
                            alt=""
                            className="scroll-image-1"
                          />
                        </div>
                        <div className="scroll-image-wrapper-2 scene-1-img">
                          <img
                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8dd25d35b27b7d7494_image-2.jpg"
                            loading="eager"
                            sizes="(max-width: 876px) 100vw, 876px"
                            srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8dd25d35b27b7d7494_image-2-p-500.jpg 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8dd25d35b27b7d7494_image-2-p-800.jpg 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8dd25d35b27b7d7494_image-2.jpg 876w"
                            alt=""
                            className="scroll-image-2"
                          />
                        </div>
                      </div>
                      <div
                        id="w-node-_18811341-1e93-dd94-0a3a-014d2c1a0aae-badfc64d"
                        className="scrollable-column-2"
                      >
                        <div className="scroll-image-3 scene-1-img" />
                      </div>
                      <div className="scrollable-column-3">
                        <div className="scroll-image-wrapper-4 scene-1-img">
                          <img
                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f39b148406866a4bd0b_image.webp"
                            loading="eager"
                            sizes="(max-width: 800px) 100vw, 800px"
                            srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f39b148406866a4bd0b_image-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb8f39b148406866a4bd0b_image.webp 800w"
                            alt=""
                            className="scroll-image-4"
                          />
                        </div>
                        <div className="scroll-image-wrapper-5 scene-1-img">
                          <img
                            src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67b3a234f963a43e9ff4260c_image33.jpg"
                            loading="eager"
                            sizes="(max-width: 680px) 100vw, 680px"
                            srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67b3a234f963a43e9ff4260c_image33-p-500.jpg 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67b3a234f963a43e9ff4260c_image33.jpg 680w"
                            alt=""
                            className="scroll-image-5"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="scrollable-screen-2">
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb91aacad347c3933df245_Group%201117.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb91aacad347c3933df245_Group%201117-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb91aacad347c3933df245_Group%201117-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb91aacad347c3933df245_Group%201117-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb91aacad347c3933df245_Group%201117.webp 1600w"
                        alt=""
                        className="scroll-image-sec-1 scene-2-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb911ef233a60a03d14800_Group%201118.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb911ef233a60a03d14800_Group%201118-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb911ef233a60a03d14800_Group%201118-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb911ef233a60a03d14800_Group%201118-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb911ef233a60a03d14800_Group%201118.webp 1600w"
                        alt=""
                        className="scroll-image-sec-2 scene-2-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8cbe1ee6b64b9486b6_image-6.jpg"
                        loading="eager"
                        sizes="(max-width: 598px) 100vw, 598px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8cbe1ee6b64b9486b6_image-6-p-500.jpg 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67ab4f8cbe1ee6b64b9486b6_image-6.jpg 598w"
                        alt=""
                        className="scroll-image-sec-3 scene-2-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb939d998436ceed4894cf_J17A3061%20(2)%201.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb939d998436ceed4894cf_J17A3061%20(2)%201-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb939d998436ceed4894cf_J17A3061%20(2)%201-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb939d998436ceed4894cf_J17A3061%20(2)%201-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb939d998436ceed4894cf_J17A3061%20(2)%201.webp 1600w"
                        alt=""
                        className="scroll-image-sec-1 scene-3-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d0f2905b51bcfec093b_Group%201115.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d0f2905b51bcfec093b_Group%201115-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d0f2905b51bcfec093b_Group%201115-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d0f2905b51bcfec093b_Group%201115-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d0f2905b51bcfec093b_Group%201115.webp 1600w"
                        alt=""
                        className="scroll-image-sec-2 scene-3-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9bfcae7be5ea466fd243_Group%201122.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9bfcae7be5ea466fd243_Group%201122-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9bfcae7be5ea466fd243_Group%201122-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9bfcae7be5ea466fd243_Group%201122-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9bfcae7be5ea466fd243_Group%201122.webp 1600w"
                        alt=""
                        className="scroll-image-sec-3 scene-3-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb961ea7124abc1984ac2b_Group%201121.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb961ea7124abc1984ac2b_Group%201121-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb961ea7124abc1984ac2b_Group%201121-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb961ea7124abc1984ac2b_Group%201121-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb961ea7124abc1984ac2b_Group%201121.webp 1600w"
                        alt=""
                        className="scroll-image-sec-1 scene-4-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c404e6893f4afcce147_Group%201123.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c404e6893f4afcce147_Group%201123-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c404e6893f4afcce147_Group%201123-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c404e6893f4afcce147_Group%201123-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c404e6893f4afcce147_Group%201123.webp 1600w"
                        alt=""
                        className="scroll-image-sec-2 scene-4-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c5e15ec94e322915b89_Group%201125.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c5e15ec94e322915b89_Group%201125-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c5e15ec94e322915b89_Group%201125-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c5e15ec94e322915b89_Group%201125-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c5e15ec94e322915b89_Group%201125.webp 1600w"
                        alt=""
                        className="scroll-image-sec-3 scene-4-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c9d2fbef7e18c2148bc_Group%201126.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c9d2fbef7e18c2148bc_Group%201126-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c9d2fbef7e18c2148bc_Group%201126-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c9d2fbef7e18c2148bc_Group%201126-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c9d2fbef7e18c2148bc_Group%201126.webp 1600w"
                        alt=""
                        className="scroll-image-sec-1 scene-5-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c1d998436ceed4da890_Group%201120.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c1d998436ceed4da890_Group%201120-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c1d998436ceed4da890_Group%201120-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c1d998436ceed4da890_Group%201120-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9c1d998436ceed4da890_Group%201120.webp 1600w"
                        alt=""
                        className="scroll-image-sec-2 scene-5-img"
                      />
                      <img
                        src="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d577de0cd9c38518a31_Group%201114.webp"
                        loading="eager"
                        sizes="(max-width: 1600px) 100vw, 1600px"
                        srcSet="https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d577de0cd9c38518a31_Group%201114-p-500.webp 500w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d577de0cd9c38518a31_Group%201114-p-800.webp 800w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d577de0cd9c38518a31_Group%201114-p-1080.webp 1080w, https://cdn.prod.website-files.com/6753439d3da31c3534ed228c/67fb9d577de0cd9c38518a31_Group%201114.webp 1600w"
                        alt=""
                        className="scroll-image-sec-3 scene-5-img"
                      />
                    </div>
                    <div className="normal-section">
                      <div className="relative scrollable-h-1">
                        <h2
                          chars-split=""
                          text-split=""
                          className="text-140-100 text-white mob-text-50 heading-without-sound"
                        >
                          Following our core founding principle.{" "}
                        </h2>
                        <p
                          chars-split=""
                          className="text-140-100 text-white mob-text-50 heading-with-sound"
                        >
                          Following our core founding principle.{" "}
                        </p>
                      </div>
                      <div className="brand-shape-wrapper" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="black-wrapper">
          <div
            id="we-prioritize-text-section"
            className="section pt-80 bg-black we-prio-section"
          >
            <div className="container">
              <div className="relative prio-text-wrapper">
                <div
                  id="prioritize-text"
                  chars-split=""
                  className="text-80-125 text-base-gray heading-without-sound"
                >
                  We prioritize your needs over ours, knowing that your success
                  inherently leads to ours. This isn't just a cliché – it's a
                  foundational principle proven through 20 years of experience.
                  We're committed to supporting your journey every step of the
                  way, ensuring that when you thrive, we all do.
                </div>
                <div
                  chars-split=""
                  className="text-80-125 text-base-gray heading-with-sound"
                >
                  We prioritize your needs over ours, knowing that your success
                  inherently leads to ours. This isn't just a cliché – it's a
                  foundational principle proven through 20 years of experience.
                  We're committed to supporting your journey every step of the
                  way, ensuring that when you thrive, we all do.
                </div>
              </div>
            </div>
            <div className="we-prio-bg-section" />
          </div>
          <div className="footer-wrapper">
            <div className="section bg-black magic-section">
              <div className="container">
                <div className="magic-section-video w-embed w-iframe">
                  <div
                    style={{
                      position: "absolute",
                      paddingTop: "110.83984375%",
                      height: "100%",
                      left: "50%",
                      aspectRatio: "9/10",
                      transform: "translate(-50%, 0)"
                    }}
                  >
                    <iframe
                      src="https://customer-j8bvl4tyugwnzh2g.cloudflarestream.com/566506854872690241d39211ca898b86/iframe?muted=false&controls=false&poster=https%3A%2F%2Fcustomer-j8bvl4tyugwnzh2g.cloudflarestream.com%2F566506854872690241d39211ca898b86%2Fthumbnails%2Fthumbnail.jpg"
                      loading="lazy"
                      style={{
                        border: "none",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        height: "100%",
                        width: "100%"
                      }}
                      allow="accelerometer; gyroscope; encrypted-media; picture-in-picture;"
                      allowFullScreen="false"
                      id="stream-player-magic"
                    />
                  </div>
                </div>
                <div className="magic-body">
                  <div className="relative footer-text-1">
                    <div
                      chars-split=""
                      className="text-white text-base-regular-100 heading-without-sound"
                    >
                      Ultimately, it's not a
                    </div>
                    <div
                      chars-split=""
                      className="text-white text-base-regular-100 heading-with-sound"
                    >
                      Ultimately, it's not a
                    </div>
                  </div>
                  <div className="relative footer-text-2">
                    <div
                      chars-split=""
                      className="text-200 text-white heading-without-sound"
                    >
                      magic.
                    </div>
                    <div
                      chars-split=""
                      className="text-200 text-white heading-with-sound"
                    >
                      magic.
                    </div>
                  </div>
                  <div className="relative footer-text-3">
                    <div
                      chars-split=""
                      className="text-white text-base-regular-100 mt-40px heading-without-sound"
                    >
                      It's all skill, experience,
                      <br />
                      and dedication.
                    </div>
                    <div
                      chars-split=""
                      className="text-white text-base-regular-100 mt-40px heading-with-sound"
                    >
                      It's all skill, experience,
                      <br />
                      and dedication.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lazers-bottom-gradient" />
        </div>
      </main>
    </div>
    <div className="footer bg-black">
      <div className="container footer-container">
        <div className="horizontal-line opacity-60" />
        <div className="footer-body text-meduim-gray">
          <div>PLATFORM GLOBAL LLC. Established in 2007</div>
          <div>© 2025 All rights reserved</div>
        </div>
      </div>
    </div>
    <div className="embeded-scripts w-embed w-script">
      <audio
        crossOrigin="anonymous"
        id="bg-sound"
        preload="auto"
        src="https://platform-assets.vercel.app/bg-sound.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-1"
        preload="auto"
        src="https://platform-assets.vercel.app/001_Keen_Welcome.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-2"
        preload="auto"
        src="https://platform-assets.vercel.app/002_Keen_to-put-it-simply.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-3"
        preload="auto"
        src="https://platform-assets.vercel.app/003_Keen-Two-Decades.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-4"
        preload="auto"
        src="https://platform-assets.vercel.app/004_Keen_We-Deliver.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-5"
        preload="auto"
        src="https://platform-assets.vercel.app/005_Keen_flashy-logos.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-6"
        preload="auto"
        src="https://platform-assets.vercel.app/006_Keen_Real-stories.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-7"
        preload="auto"
        src="https://platform-assets.vercel.app/007_Keen_Humans.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-8"
        preload="auto"
        src="https://platform-assets.vercel.app/008_Keen_helping-others.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-9"
        preload="auto"
        src="https://platform-assets.vercel.app/009_Keen_core-principle.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-10"
        preload="auto"
        src="https://platform-assets.vercel.app/010_Keen_prioritize-your-needs.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-11"
        preload="auto"
        src="https://platform-assets.vercel.app/011_Keen_magic.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-12"
        preload="auto"
        src="https://platform-assets.vercel.app/012_Keen_Lets-get-started.mp3"
      />
      <audio
        crossOrigin="anonymous"
        id="speech-13"
        preload="auto"
        src="https://platform-assets.vercel.app/013_Thank_you_for_the_details.mp3"
      />
    </div>
  </div>
  )
}