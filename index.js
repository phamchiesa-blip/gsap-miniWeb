var tl = gsap.timeline();
tl.from(".title", {
    y: -100,
    opacity: 0,
    delay: 1,
    duration: 0.5
});
tl.from(".part2 h4", {
    y: -30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.3
});
tl.from(".part2 button", {
    y: -30,
    opacity: 0,
    duration: 0.5,
});

tl.from(".sub-title", {
    x: -700,
    opacity: 0,
    ease: 'linear',
    duration: 0.5
});

tl.from(".desc", {
    x: -700,
    opacity: 0,
    ease: 'power1.inOut',
    duration: 0.5
});

tl.from(".center-part1 button", {
    x: -300,
    opacity: 0,
    duration: 0.5
});

tl.from(".center-part2", {
    opacity: 0,
    ease: 'power1.inOut',
    duration: 0.5
}, "-=1");

// nghiên cứu cho chữ chạy vô hạn
tl.from(".section1_bottom img", {
    opacity: 0,
    y: 30,
    stagger: 0.3,
    duration: 0.5
});

gsap.from(".services h1", {
    x: -100,
    opacity: 0,
    duration: 0.4,
    scrollTrigger: {
        trigger: ".services h1",
        scrub: true
    }
});

gsap.from(".services p", {
    x: 100,
    opacity: 0,
    duration: 0.4,
    scrollTrigger: {
        trigger: ".services p",
        scrub: 1,
        end: "top 30%"
    }
});

gsap.from(".line1", {
    x: -300,
    opacity: 0,
    duration: 0.7,
    scrollTrigger: {
        trigger: ".line1",
        start: "top 60%"
    }
}, "+=1");

gsap.from(".line2", {
    x: 300,
    opacity: 0,
    duration: 0.7,
    scrollTrigger: {
        trigger: ".line2",
        start: "top 60%"
    }
}, "<");

gsap.from(".line4", {
    x: 300,
    opacity: 0,
    duration: 0.4,
    scrollTrigger: {
        trigger: ".line4",
       
    }
});

gsap.from(".line3", {
    x: -300,
    opacity: 0,
    duration: 0.4,
    scrollTrigger: {
        trigger: ".line3",
        
    }
});
