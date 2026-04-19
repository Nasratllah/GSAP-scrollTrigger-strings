gsap.to("body", {

    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {

            let scrollProgress = - (2400 * self.progress);
            gsap.set("body", { "--strokeDashoffset": scrollProgress });

        }
    }

});