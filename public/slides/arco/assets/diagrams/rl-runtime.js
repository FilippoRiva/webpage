function setupRuntimeDiagram(deck) {
	const slide = document.querySelector('[aria-labelledby="architecture-runtime-title"]');
	const diagram = slide.querySelector('.runtime-diagram');
	const track = diagram.querySelector('.runtime-agent-track');
	const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
	const animations = new Set();
	let activeStep;
	let revision = 0;

	function animate(element, frames, options) {
		const animation = element.animate(frames, options);
		animations.add(animation);
		return animation.finished.then(() => {
			animations.delete(animation);
			animation.cancel();
		});
	}

	function transfer(packetName, routeName) {
		const packet = diagram.querySelector(`[data-packet="${packetName}"]`);
		const route = diagram.querySelector(`[data-route="${routeName}"]`);
		const length = route.getTotalLength();
		const frames = Array.from({ length: 49 }, (_, index) => {
			const fraction = index / 48;
			const point = route.getPointAtLength(length * fraction);
			return {
				transform: `translate(${point.x}px, ${point.y}px)`,
				opacity: Math.min(fraction * 12, (1 - fraction) * 12, 1),
			};
		});
		return animate(packet, frames, {
			duration: Math.max(1150, Math.min(1700, length * 2.4)),
			easing: 'ease-in-out',
		});
	}

	function setPhase(phase) {
		diagram.dataset.phase = phase;
	}

	async function update(force = false) {
		const step = deck.getCurrentSlide() === slide ? deck.getIndices().f ?? -1 : null;
		if (step === activeStep && !force) return;

		const previousStep = activeStep;
		activeStep = step;
		const run = ++revision;
		for (const animation of animations) animation.cancel();
		animations.clear();
		if (step === null) return;

		const reducedMotion = motionPreference.matches;
		const slideTrack = step === 4 && previousStep === 3 && !reducedMotion && !force;
		track.classList.toggle('runtime-agent-track--sliding', slideTrack);
		// Commit the transition class before changing the target position.
		if (slideTrack) track.getBoundingClientRect();
		diagram.dataset.agent = step === 4 ? 'analyzer' : 'retriever';
		if (reducedMotion) {
			setPhase(['observation', 'request', 'resolved', 'applied', 'applied'][step] ?? 'idle');
			return;
		}

		try {
			if (step === 4) {
				setPhase('handoff');
				if (slideTrack) await Promise.all(track.getAnimations().map(animation => animation.finished));
				if (run !== revision) return;
				setPhase('observation');
				await transfer('observation', 'request');
				if (run !== revision) return;
				setPhase('response');
				await transfer('id', 'response');
				if (run !== revision) return;
				setPhase('applying');
				await transfer('configuration', 'apply');
				if (run === revision) setPhase('applied');
			} else if (step === 3) {
				setPhase('applying');
				await transfer('configuration', 'apply');
				if (run === revision) setPhase('applied');
			} else if (step === 2) {
				setPhase('response');
				await transfer('id', 'response');
				if (run === revision) setPhase('resolved');
			} else if (step === 1) {
				setPhase('request');
				await transfer('observation', 'request');
				if (run === revision) setPhase('waiting');
			} else {
				setPhase(step === 0 ? 'observation' : 'idle');
			}
		} catch (error) {
			if (error.name !== 'AbortError') throw error;
		}
	}

	for (const event of ['ready', 'slidechanged', 'fragmentshown', 'fragmenthidden']) {
		deck.on(event, () => update());
	}
	motionPreference.addEventListener('change', () => update(true));
}
