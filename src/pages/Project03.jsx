import { useEffect, useRef, useState } from 'react';
import P3Page27Cover from '../components/project03/P3Page27Cover';
import P3Page28Background from '../components/project03/P3Page28Background';
import P3Page29Hypothesis from '../components/project03/P3Page29Hypothesis';
import P3Page30Strategy from '../components/project03/P3Page30Strategy';
import P3Page31MainDesign from '../components/project03/P3Page31MainDesign';
import P3Page32Review from '../components/project03/P3Page32Review';
import './Project03.css';

const STEP_COOLDOWN_MS = 550;
const EXIT_SETTLE_MS = 900;
const WHEEL_IDLE_MS = 180;
const MAX_EXIT_BLOCK_MS = 1600;
const MIN_WHEEL_DELTA = 15;

function Project03() {
  const pageRef = useRef(null);
  const [designStep, setDesignStep] = useState(0);
  const stepRef = useRef(0);
  const isActiveRef = useRef(false);
  const lockUntilRef = useRef(0);
  const exitLockUntilRef = useRef(0);
  const exitBlockMaxUntilRef = useRef(0);
  const awaitingWheelIdleRef = useRef(false);
  const wheelIdleTimerRef = useRef(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return;

    const designEl = pageEl.querySelector('#p3-design');
    if (!designEl) return;

    const clearWheelIdleTimer = () => {
      if (wheelIdleTimerRef.current !== null) {
        window.clearTimeout(wheelIdleTimerRef.current);
        wheelIdleTimerRef.current = null;
      }
    };

    const armWheelIdleGate = () => {
      awaitingWheelIdleRef.current = true;
      clearWheelIdleTimer();
      wheelIdleTimerRef.current = window.setTimeout(() => {
        awaitingWheelIdleRef.current = false;
        wheelIdleTimerRef.current = null;
      }, WHEEL_IDLE_MS);
    };

    const updateStep = (nextStep, { cooldown = false, guardExit = false } = {}) => {
      const now = Date.now();
      stepRef.current = nextStep;
      setDesignStep(nextStep);
      if (cooldown) {
        lockUntilRef.current = now + STEP_COOLDOWN_MS;
      }
      if (guardExit) {
        exitLockUntilRef.current = now + EXIT_SETTLE_MS;
        exitBlockMaxUntilRef.current = now + MAX_EXIT_BLOCK_MS;
        armWheelIdleGate();
      }
    };

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      updateStep(3);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.45) {
            isActiveRef.current = true;
            if (stepRef.current === 0) {
              updateStep(1, { cooldown: true, guardExit: true });
            }
          } else {
            isActiveRef.current = false;
            if (!entry.isIntersecting && stepRef.current !== 0) {
              clearWheelIdleTimer();
              awaitingWheelIdleRef.current = false;
              updateStep(0);
            }
          }
        });
      },
      {
        root: null,
        threshold: [0, 0.45],
      }
    );

    observer.observe(designEl);

    const handleWheel = (e) => {
      if (!isActiveRef.current) return;
      if (window.innerWidth <= 900) return;

      const currentStep = stepRef.current;
      const { deltaY } = e;
      if (deltaY === 0) return;

      const goingDown = deltaY > 0;
      const goingUp = deltaY < 0;
      const canAdvance = goingDown && currentStep >= 1 && currentStep < 3;
      const canRetreat = goingUp && currentStep > 1;
      const isExitingBoundary =
        (goingDown && currentStep === 3) || (goingUp && currentStep <= 1);
      const now = Date.now();

      if (isExitingBoundary) {
        const withinSettle = now < exitLockUntilRef.current;
        const withinInertiaTail =
          awaitingWheelIdleRef.current && now < exitBlockMaxUntilRef.current;

        if (withinSettle || withinInertiaTail) {
          e.preventDefault();
          armWheelIdleGate();
          return;
        }
        return;
      }

      if (now < lockUntilRef.current) {
        e.preventDefault();
        return;
      }

      if (!canAdvance && !canRetreat) {
        return;
      }

      e.preventDefault();

      if (Math.abs(deltaY) <= MIN_WHEEL_DELTA) return;

      const nextStep = goingDown ? currentStep + 1 : currentStep - 1;
      updateStep(nextStep, {
        cooldown: true,
        guardExit: nextStep === 3 || nextStep === 1,
      });
    };

    const handleKeyDown = (e) => {
      if (!isActiveRef.current) return;
      if (window.innerWidth <= 900) return;
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;

      const currentStep = stepRef.current;
      const goingDown = e.key === 'ArrowDown';
      const goingUp = e.key === 'ArrowUp';
      const canAdvance = goingDown && currentStep >= 1 && currentStep < 3;
      const canRetreat = goingUp && currentStep > 1;
      const isExitingBoundary =
        (goingDown && currentStep === 3) || (goingUp && currentStep <= 1);
      const now = Date.now();

      if (isExitingBoundary) {
        if (now < exitLockUntilRef.current) {
          e.preventDefault();
        }
        return;
      }

      if (!canAdvance && !canRetreat) return;

      e.preventDefault();

      if (now < lockUntilRef.current) return;

      const nextStep = goingDown ? currentStep + 1 : currentStep - 1;
      updateStep(nextStep, {
        cooldown: true,
        guardExit: nextStep === 3 || nextStep === 1,
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      observer.disconnect();
      clearWheelIdleTimer();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <main ref={pageRef} className="p3-page">
      {/* =====================================================================
          Project 03: Pages 27~32 (Cover, Background, Hypothesis, Strategy, Main Design, Review)
         ===================================================================== */}
      <P3Page27Cover />
      <P3Page28Background />
      <P3Page29Hypothesis />
      <P3Page30Strategy />
      <P3Page31MainDesign step={designStep} />
      <P3Page32Review />
    </main>
  );
}

export default Project03;
