import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Skip preloader if already shown in this session
    const hasLoaded = sessionStorage.getItem('aurelia_preloaded');
    if (hasLoaded) {
      setIsComplete(true);
      return;
    }

    let targetProgress = 15; // Initial DOM state
    let displayedProgress = 0;
    let animationFrameId;
    let isDone = false;

    const finishPreloader = () => {
      if (isDone) return;
      isDone = true;
      targetProgress = 100;
    };

    // 1. Track actual loading state of all images on the page
    const trackAssets = () => {
      const images = Array.from(document.querySelectorAll('img'));
      const totalImages = images.length;

      if (totalImages === 0) {
        if (document.readyState === 'complete') {
          finishPreloader();
        } else {
          targetProgress = 75;
        }
        return;
      }

      let loadedCount = 0;

      const updateAssetProgress = () => {
        loadedCount += 1;
        // Map image progress to 20%–95% range
        const ratio = loadedCount / totalImages;
        targetProgress = Math.max(targetProgress, Math.round(20 + ratio * 75));

        if (loadedCount >= totalImages && document.readyState === 'complete') {
          finishPreloader();
        }
      };

      images.forEach((img) => {
        if (img.complete) {
          updateAssetProgress();
        } else {
          img.addEventListener('load', updateAssetProgress, { once: true });
          img.addEventListener('error', updateAssetProgress, { once: true });
        }
      });
    };

    // 2. Window 'load' event (fires when CSS, Fonts, Scripts, Images are all done)
    const handleWindowLoad = () => {
      finishPreloader();
    };

    if (document.readyState === 'complete') {
      trackAssets();
      finishPreloader();
    } else {
      // Start tracking images once DOM is ready
      const domTimer = setTimeout(trackAssets, 50);
      window.addEventListener('load', handleWindowLoad, { once: true });

      // 3. Failsafe: auto-complete after 3.5s on very slow connections
      const fallbackTimer = setTimeout(finishPreloader, 3500);

      // 4. Smooth 60fps counter animation
      const renderProgress = () => {
        if (displayedProgress < targetProgress) {
          const step = Math.max(1, Math.ceil((targetProgress - displayedProgress) * 0.18));
          displayedProgress = Math.min(targetProgress, displayedProgress + step);
          setCount(displayedProgress);
        }

        if (displayedProgress >= 100) {
          setTimeout(() => {
            setIsComplete(true);
            sessionStorage.setItem('aurelia_preloaded', 'true');
          }, 250);
          return;
        }

        animationFrameId = requestAnimationFrame(renderProgress);
      };

      animationFrameId = requestAnimationFrame(renderProgress);

      return () => {
        clearTimeout(domTimer);
        clearTimeout(fallbackTimer);
        window.removeEventListener('load', handleWindowLoad);
        cancelAnimationFrame(animationFrameId);
      };
    }

    // If already in complete state, quickly ramp to 100% and hide
    const quickRender = () => {
      if (displayedProgress < 100) {
        displayedProgress = Math.min(100, displayedProgress + 8);
        setCount(displayedProgress);
        animationFrameId = requestAnimationFrame(quickRender);
      } else {
        setTimeout(() => {
          setIsComplete(true);
          sessionStorage.setItem('aurelia_preloaded', 'true');
        }, 220);
      }
    };

    animationFrameId = requestAnimationFrame(quickRender);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {!isComplete && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[99999] flex flex-col justify-between bg-inverse-surface text-inverse-on-surface p-8 md:p-14 select-none"
        >
          {/* Top Label */}
          <div className="flex justify-between items-center text-[10px] tracking-tracked-wide uppercase text-tertiary-fixed-dim font-medium">
            <span>Studio Aurelia Monograph</span>
            <span>Zurich · Milan</span>
          </div>

          {/* Center Brand Identity */}
          <div className="text-center space-y-4 my-auto">
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, letterSpacing: '0.02em' }}
              transition={{ duration: 0.8 }}
              className="font-serif-editorial text-2xl md:text-4xl text-white font-normal"
            >
              STUDIO AURELIA
            </motion.h1>

            <p className="font-body text-[11px] tracking-tracked uppercase text-tertiary-fixed-dim">
              Architecture &amp; Curated Interiors
            </p>
          </div>

          {/* Bottom Row: Minimalist Percentage Counter & Track */}
          <div className="flex justify-between items-end border-t border-[#403e3b] pt-6">
            <div className="w-32 h-[1px] bg-[#403e3b] relative overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-primary"
                style={{ width: `${count}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            <div className="font-serif-editorial text-3xl md:text-5xl text-white tabular-nums tracking-tighter">
              {count < 10 ? `0${count}` : count}
              <span className="text-sm font-body text-inverse-primary ml-1">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}