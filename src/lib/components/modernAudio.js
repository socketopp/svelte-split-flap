/**
 * Modern Web Audio API implementation for split-flap sound effects
 * Inspired by advanced audio control patterns with proper fade capabilities
 */

/** @typedef {'none' | 'in' | 'out' | 'both'} FadeType */
/** @typedef {{type: FadeType, duration: number}} Fade */
/** @typedef {'idle' | 'paused' | 'running'} State */

/**
 * @typedef {Object} PlayOptions
 * @property {number} [volume] - Volume level (0-1)
 * @property {number} [speed] - Playback speed multiplier
 * @property {number} [start] - Start time in seconds
 * @property {number} [end] - End time in seconds
 * @property {number} [delay] - Delay before playing in seconds
 * @property {number} [loop] - Number of loops (0 = no loop)
 * @property {number} [pan] - Stereo pan position (-1 = left, 0 = center, 1 = right)
 * @property {Fade} [fade] - Fade configuration
 */

const browser = typeof window !== 'undefined';

export class SplitFlapSound {
	/** @type {AudioContext|undefined} */
	#audioContext;
	/** @type {AudioBuffer|undefined} */
	#audioBuffer;
	/** @type {AudioBufferSourceNode|undefined} */
	#audioNode;
	/** @type {AudioBufferSourceNode[]} */
	#activeNodes = [];
	/** @type {GainNode|undefined} */
	#volumeNode;
	/** @type {StereoPannerNode|undefined} */
	#panNode;
	/** @type {HTMLAudioElement|undefined} */
	#simpleAudio;
	/** @type {boolean} */
	#useSimpleAudio = false;
	/** @type {boolean} */
	#webAudioInitialized = false;

	/** @type {number} */
	volume = 0.6;
	/** @type {number} */
	start = 0;
	/** @type {number|undefined} */
	end;
	/** @type {number} */
	speed = 1;
	/** @type {number} */
	delay = 0;
	/** @type {number} */
	loop = 0;
	/** @type {number} */
	pan = 0;
	/** @type {Fade} */
	fade = { type: 'none', duration: 0 };
	/** @type {State} */
	state = 'idle';

	/** @type {string|null} */
	#workingSoundPath = null; // Add this to store the working path

	/**
	 * Try to load the bundled sound file with fallbacks
	 * @returns {Promise<void>}
	 */
	#tryLoadDefaultSound() {
		if (!this.#simpleAudio) return Promise.resolve();

		const fallbackPaths = [
			// Check if user has custom sound in their public folder
			'/split-flap-audio.mp3',
			// Check common CDN/asset paths
			'/assets/split-flap-audio.mp3',
			'/sounds/split-flap-audio.mp3'
			// Fallback: no sound (silent mode)
		];

		return new Promise((resolve) => {
			let pathIndex = 0;

			const tryNextPath = () => {
				if (pathIndex >= fallbackPaths.length) {
					console.warn('SplitFlap: No fallback sound found, running in silent mode');
					resolve();
					return;
				}

				if (this.#simpleAudio) {
					this.#simpleAudio.src = fallbackPaths[pathIndex];

					const onSuccess = () => {
						this.#workingSoundPath = this.#simpleAudio?.src || null;
						console.debug(
							'SplitFlap: Fallback sound loaded from:',
							this.#workingSoundPath
						);
						cleanup();
						resolve();
					};

					const onError = () => {
						cleanup();
						pathIndex++;
						tryNextPath();
					};

					const cleanup = () => {
						this.#simpleAudio?.removeEventListener('canplaythrough', onSuccess);
						this.#simpleAudio?.removeEventListener('error', onError);
					};

					this.#simpleAudio.addEventListener('canplaythrough', onSuccess, { once: true });
					this.#simpleAudio.addEventListener('error', onError, { once: true });
				}
			};

			tryNextPath();
		});
	}

	/**
	 * Load audio file and decode it
	 * @param {string} url - URL of the audio file
	 */
	async #loadSound(url) {
		if (!this.#audioContext) return;
		try {
			const response = await fetch(url);
			const arrayBuffer = await response.arrayBuffer();
			this.#audioBuffer = await this.#audioContext.decodeAudioData(arrayBuffer);
			console.debug('Audio loaded successfully:', url);
		} catch (error) {
			console.error('Failed to load audio:', error);
		}
	}

	/**
	 * Create a new audio buffer source node
	 * @param {AudioBufferSourceOptions} [options] - Options for the audio node
	 * @returns {AudioBufferSourceNode|undefined}
	 */
	#createAudioNode(options) {
		if (!this.#audioContext) return;
		const audio = new AudioBufferSourceNode(this.#audioContext, {
			buffer: this.#audioBuffer,
			...options
		});
		return audio;
	}

	/**
	 * Create a gain node for volume control
	 * @param {GainOptions} [options] - Options for the gain node
	 * @returns {GainNode|undefined}
	 */
	#createVolumeNode(options) {
		if (!this.#audioContext) return;
		const volume = new GainNode(this.#audioContext, options);
		return volume;
	}

	/**
	 * Create a stereo panner node for left/right positioning
	 * @param {StereoPannerOptions} [options] - Options for the panner node
	 * @returns {StereoPannerNode|undefined}
	 */
	#createPanNode(options) {
		if (!this.#audioContext) return;
		const panner = new StereoPannerNode(this.#audioContext, options);
		return panner;
	}

	/**
	 * Apply fade effect to the current audio
	 */
	#fadeVolume() {
		if (!this.#audioContext || !this.#audioBuffer || !this.#volumeNode) return;

		const startTime = this.#audioContext.currentTime + this.delay;
		const playbackEnd = this.end ?? this.#audioBuffer.duration;
		const playbackRate = this.#audioNode?.playbackRate.value ?? 1;

		const originalDuration = playbackEnd - this.start;
		const effectiveDuration = originalDuration / playbackRate;

		const fadeDuration = Math.min(this.fade.duration, effectiveDuration / 2);
		const fadeStartTime = startTime + effectiveDuration - fadeDuration;
		const fadeEndTime = startTime + effectiveDuration;

		if (this.fade.type === 'in') {
			this.#volumeNode.gain.setValueAtTime(0, startTime);
			this.#volumeNode.gain.linearRampToValueAtTime(this.volume, startTime + fadeDuration);
		}

		if (this.fade.type === 'out') {
			this.#volumeNode.gain.setValueAtTime(this.volume, fadeStartTime);
			this.#volumeNode.gain.linearRampToValueAtTime(0, fadeEndTime);
		}

		if (this.fade.type === 'both') {
			// fade in
			this.#volumeNode.gain.setValueAtTime(0, startTime);
			this.#volumeNode.gain.linearRampToValueAtTime(this.volume, startTime + fadeDuration);
			// fade out
			this.#volumeNode.gain.setValueAtTime(this.volume, fadeStartTime);
			this.#volumeNode.gain.linearRampToValueAtTime(0, fadeEndTime);
		}

		// Stop the audio when fade completes
		this.#audioNode?.stop(fadeEndTime);
	}

	/**
	 * Create a new SplitFlapSound instance
	 * @param {string} [url] - URL of the audio file to load (optional)
	 */
	constructor(url) {
		if (!browser) return;

		if (url) {
			// Check if this is a bundled file (starts with blob: or data: after Vite processing)
			// or an external URL (starts with http/https)

			// Use simple Audio element for bundled files (more reliable)
			this.#useSimpleAudio = true;
			this.#simpleAudio = new Audio();
			this.#simpleAudio.preload = 'auto';

			this.#workingSoundPath = url;
			this.#simpleAudio.src = url;
		} else {
			// Fallback to default paths if no URL provided
			this.#useSimpleAudio = true;
			this.#simpleAudio = new Audio();
			this.#simpleAudio.preload = 'auto';
			this.#tryLoadDefaultSound();
		}
	}

	/**
	 * Play the audio with specified options
	 * @param {PlayOptions} [options] - Play options
	 */
	async play(options = {}) {
		// Wait for audio to be ready if it's still loading
		if (this.#useSimpleAudio && !this.#workingSoundPath) {
			await new Promise((resolve) => setTimeout(resolve, 100));

			if (!this.#workingSoundPath) {
				console.warn('SplitFlap: Audio still loading, skipping play request');
				return;
			}
		}

		const {
			volume = 0.6,
			speed = 1,
			start = 0,
			end,
			delay = 0,
			loop = 0,
			pan = 0,
			fade = { type: 'none', duration: 0 }
		} = options;

		this.volume = volume;
		this.speed = speed;
		this.start = start;
		this.end = end;
		this.delay = delay;
		this.loop = loop;
		this.pan = pan;
		this.fade = fade;
		this.state = 'running';

		if (this.#useSimpleAudio) {
			if (!this.#workingSoundPath) {
				console.warn('SplitFlap: No working sound path available');
				return;
			}

			// REUSE existing audio element - DON'T create fresh ones
			if (!this.#simpleAudio) {
				this.#simpleAudio = new Audio(this.#workingSoundPath);
				this.#simpleAudio.preload = 'auto';
			}
			const audio = this.#simpleAudio;

			// Reset the existing audio for replay
			audio.pause();
			audio.currentTime = start;
			audio.playbackRate = speed;

			// Check if this is an external URL
			const isExternalUrl =
				this.#workingSoundPath.startsWith('http://') ||
				this.#workingSoundPath.startsWith('https://');

			// Handle Web Audio API setup for panning (local files only)
			if (!isExternalUrl) {
				try {
					if (!this.#audioContext) {
						this.#audioContext = new AudioContext();
					}

					// Only create Web Audio nodes once - NEVER recreate MediaElementSource
					if (!this.#webAudioInitialized) {
						const source = this.#audioContext.createMediaElementSource(audio);
						this.#volumeNode = this.#createVolumeNode({ gain: volume });
						this.#panNode = this.#createPanNode({ pan: pan });

						if (this.#volumeNode && this.#panNode) {
							source
								.connect(this.#volumeNode)
								.connect(this.#panNode)
								.connect(this.#audioContext.destination);
							this.#webAudioInitialized = true;
						}
					} else {
						// Update existing nodes - MediaElementSource remains connected
						if (this.#volumeNode) {
							this.#volumeNode.gain.value = volume;
						}
						if (this.#panNode) {
							this.#panNode.pan.value = pan;
						}
					}
				} catch (error) {
					console.warn(
						'SplitFlap: Web Audio panning failed, using basic playback:',
						error instanceof Error ? error.message : error
					);
					audio.volume = volume;
				}
			} else {
				// Basic HTML Audio for external URLs
				audio.volume = volume;
				if (pan !== 0) {
					console.warn(
						'SplitFlap: Panning not available for external URLs due to CORS restrictions.'
					);
				}
			}

			// Play the reused audio element
			try {
				await audio.play();
			} catch (error) {
				console.error('Simple audio playback failed:', error);
				this.state = 'idle';
				return;
			}

			// Set up end handler
			audio.onended = () => {
				this.state = 'idle';
				if (loop > 0) {
					this.play({ ...options, loop: loop - 1 });
				}
			};

			return;
		}

		// Web Audio API playback (this path is no longer used but kept for completeness)
		if (!this.#audioContext || !this.#audioBuffer) {
			console.warn('Web Audio not ready');
			return;
		}

		this.#audioNode = this.#createAudioNode({ playbackRate: this.speed });
		if (!this.#audioNode) return;

		this.#volumeNode = this.#createVolumeNode({ gain: this.volume });
		if (!this.#volumeNode) return;

		this.#panNode = this.#createPanNode({ pan: this.pan });
		if (!this.#panNode) return;

		this.#activeNodes.push(this.#audioNode);
		// Chain: AudioSource → Volume → Pan → Destination
		this.#audioNode
			.connect(this.#volumeNode)
			.connect(this.#panNode)
			.connect(this.#audioContext.destination);

		const startTime = this.#audioContext.currentTime + this.delay;
		this.#audioNode.start(startTime, this.start, this.end);

		if (this.fade.type !== 'none') this.#fadeVolume();

		this.#audioNode.onended = () => {
			// Remove the audio node when done
			this.#activeNodes = this.#activeNodes.filter((node) => node !== this.#audioNode);

			if (this.state !== 'paused' && loop) {
				this.loop = loop;
				this.play({ ...options, loop: (this.loop -= 1) });
			} else {
				this.state = 'idle';
			}
		};
	}

	/**
	 * Stop all currently playing audio
	 */
	stop() {
		if (this.#useSimpleAudio && this.#simpleAudio) {
			this.#simpleAudio.pause();
			this.#simpleAudio.currentTime = 0;
		} else {
			// Stop every audio node that's playing
			this.#activeNodes.forEach((audioNode) => audioNode.stop());
			this.#activeNodes = [];
		}
		this.state = 'paused';
	}

	/**
	 * Fade out the current audio over specified duration
	 * @param {number} duration - Fade out duration in seconds
	 */
	fadeOut(duration = 0.25) {
		if (this.state !== 'running') return;

		if (this.#useSimpleAudio && this.#simpleAudio) {
			// If using Web Audio API, fade the gain node instead of HTML audio volume
			if (this.#webAudioInitialized && this.#volumeNode) {
				const currentTime = this.#audioContext?.currentTime || 0;
				const currentVolume = this.#volumeNode.gain.value;
				// Cancel any scheduled changes and fade out
				this.#volumeNode.gain.cancelScheduledValues(currentTime);
				this.#volumeNode.gain.setValueAtTime(currentVolume, currentTime);
				this.#volumeNode.gain.linearRampToValueAtTime(0, currentTime + duration);
				// Stop after fade and reset volume for next play
				setTimeout(() => {
					if (this.#volumeNode) {
						this.#volumeNode.gain.setValueAtTime(
							this.volume,
							currentTime + duration + 0.1
						);
					}
					this.stop();
				}, duration * 1000);
			} else {
				// Simple fade for HTML audio
				const startVolume = this.#simpleAudio.volume;
				const fadeSteps = 20;
				const stepDuration = (duration * 1000) / fadeSteps;
				const volumeStep = startVolume / fadeSteps;
				let currentStep = 0;

				const fadeInterval = setInterval(() => {
					currentStep++;
					const newVolume = Math.max(0, startVolume - volumeStep * currentStep);
					if (this.#simpleAudio) {
						this.#simpleAudio.volume = newVolume;
					}

					if (newVolume <= 0 || currentStep >= fadeSteps) {
						clearInterval(fadeInterval);
						// Reset volume for next play
						if (this.#simpleAudio) {
							this.#simpleAudio.volume = this.volume;
						}
						this.stop();
					}
				}, stepDuration);
			}
			return;
		}

		// Web Audio API fade
		if (!this.#audioContext || !this.#volumeNode) return;

		const currentTime = this.#audioContext.currentTime;
		const currentVolume = this.#volumeNode.gain.value;

		// Cancel any scheduled changes
		this.#volumeNode.gain.cancelScheduledValues(currentTime);
		this.#volumeNode.gain.setValueAtTime(currentVolume, currentTime);
		this.#volumeNode.gain.linearRampToValueAtTime(0, currentTime + duration);

		// Stop the audio after fade completes
		setTimeout(() => {
			this.stop();
		}, duration * 1000);
	}

	/**
	 * Get whether audio is currently playing
	 * @returns {boolean}
	 */
	isPlaying() {
		return this.state === 'running';
	}
}

// Create a singleton instance for the split-flap sound
/** @type {SplitFlapSound|undefined} */
let splitFlapSoundInstance;

/**
 * Get or create the split-flap sound instance
 * @param {string} [soundUrl] - Optional custom sound URL
 * @returns {SplitFlapSound}
 */
export function getSplitFlapSound(soundUrl) {
	if (!splitFlapSoundInstance) {
		// If no URL provided, use simple Audio element with default sound
		// If URL provided, use Web Audio API for advanced features
		splitFlapSoundInstance = new SplitFlapSound(soundUrl);
	}
	return splitFlapSoundInstance;
}

/**
 * Play the split-flap sound effect
 * @param {PlayOptions & {soundUrl?: string}} [options] - Play options with optional sound URL
 */
export function playSplitFlapSound(options = {}) {
	const { soundUrl, ...playOptions } = options;
	const sound = getSplitFlapSound(soundUrl);
	sound.play({
		volume: 0.6,
		...playOptions
	});
}

/**
 * Fade out the split-flap sound effect
 * @param {number} [duration] - Fade duration in seconds
 */
export function fadeOutSplitFlapSound(duration = 0.25) {
	const sound = getSplitFlapSound();
	sound.fadeOut(duration);
}

/**
 * Stop the split-flap sound effect immediately
 */
export function stopSplitFlapSound() {
	const sound = getSplitFlapSound();
	sound.stop();
}

/**
 * Check if split-flap sound is currently playing
 * @returns {boolean}
 */
export function isSplitFlapSoundPlaying() {
	const sound = getSplitFlapSound();
	return sound.isPlaying();
}
