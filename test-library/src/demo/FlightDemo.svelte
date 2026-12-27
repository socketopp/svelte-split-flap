<script>
	// JSDoc type names (StyleOverrides, Align, Size, LongFlapEntry, FontFamilyKey…) are the library's typedefs — the published package does not re-export them.
	import { SplitFlap } from 'svelte-split-flap';
	import { SplitFlapSoundGroup } from 'svelte-split-flap';
	import { LongFlap } from 'svelte-split-flap';
	import { Presets } from 'svelte-split-flap';
	import DemoSection from './DemoSection.svelte';
	import SoundToggle from './SoundToggle.svelte';
	import { flapContent } from './flapContent.js';

	// FlightDemo — port of the React demo's FlightDemo: two alternating flight
	// sets; every 12s the three rows flip to the other set one after another
	// (0s / 4s / 8s), so the boards ripple down the board.
	//
	// The status column uses LongFlap (the port of the React package's
	// LongFlap) with the original's bilingual status flaps and per-status
	// colors.
	/**
	 * @typedef {object} Flight
	 * @property {string} FlightNumber
	 * @property {string} AirlineID
	 * @property {string} ScheduleDepartureTime
	 * @property {string} EstimatedDepartureTime
	 * @property {string} Gate
	 * @property {string} ArrivalAirportID
	 * @property {string} DepartureRemark
	 */

	/** @type {Record<'set1' | 'set2', Flight[]>} */
	const flightSets = {
		set1: [
			{
				FlightNumber: '835',
				AirlineID: 'CI',
				ScheduleDepartureTime: '2025-01-15T14:30:00',
				EstimatedDepartureTime: '2025-01-15T14:35:00',
				Gate: 'A12',
				ArrivalAirportID: 'NRT',
				DepartureRemark: '準時ON TIME'
			},
			{
				FlightNumber: '216',
				AirlineID: 'BR',
				ScheduleDepartureTime: '2025-01-15T15:45:00',
				EstimatedDepartureTime: '2025-01-15T16:00:00',
				Gate: 'B07',
				ArrivalAirportID: 'ICN',
				DepartureRemark: '延遲DELAY'
			},
			{
				FlightNumber: '721',
				AirlineID: 'JX',
				ScheduleDepartureTime: '2025-01-15T16:20:00',
				EstimatedDepartureTime: '2025-01-15T16:20:00',
				Gate: 'C03',
				ArrivalAirportID: 'KIX',
				DepartureRemark: '登機中BOARDING'
			},
			{
				FlightNumber: '564',
				AirlineID: 'CX',
				ScheduleDepartureTime: '2025-01-15T17:10:00',
				EstimatedDepartureTime: '2025-01-15T18:30:00',
				Gate: 'A08',
				ArrivalAirportID: 'HKG',
				DepartureRemark: '時間更改SCHEDULE CHANGE'
			},
			{
				FlightNumber: '635',
				AirlineID: 'TG',
				ScheduleDepartureTime: '2025-01-15T18:45:00',
				EstimatedDepartureTime: '2025-01-15T18:45:00',
				Gate: 'D15',
				ArrivalAirportID: 'BKK',
				DepartureRemark: '準時ON TIME'
			}
		],
		set2: [
			{
				FlightNumber: '102',
				AirlineID: 'SQ',
				ScheduleDepartureTime: '2025-01-15T09:15:00',
				EstimatedDepartureTime: '2025-01-15T09:45:00',
				Gate: 'A01',
				ArrivalAirportID: 'SIN',
				DepartureRemark: '延遲DELAY'
			},
			{
				FlightNumber: '88',
				AirlineID: 'MH',
				ScheduleDepartureTime: '2025-01-15T11:30:00',
				EstimatedDepartureTime: '2025-01-15T11:30:00',
				Gate: 'B05',
				ArrivalAirportID: 'KUL',
				DepartureRemark: '準時ON TIME'
			},
			{
				FlightNumber: '456',
				AirlineID: 'UA',
				ScheduleDepartureTime: '2025-01-15T13:20:00',
				EstimatedDepartureTime: '2025-01-15T13:20:00',
				Gate: 'C10',
				ArrivalAirportID: 'LAX',
				DepartureRemark: '登機中BOARDING'
			},
			{
				FlightNumber: '789',
				AirlineID: 'AF',
				ScheduleDepartureTime: '2025-01-15T19:50:00',
				EstimatedDepartureTime: '2025-01-15T19:50:00',
				Gate: 'D02',
				ArrivalAirportID: 'CDG',
				DepartureRemark: '取消CANCELLED'
			},
			{
				FlightNumber: '321',
				AirlineID: 'BA',
				ScheduleDepartureTime: '2025-01-15T22:10:00',
				EstimatedDepartureTime: '2025-01-15T23:30:00',
				Gate: 'A18',
				ArrivalAirportID: 'LHR',
				DepartureRemark: '時間更改SCHEDULE CHANGE'
			}
		]
	};

	/** @type {('set1' | 'set2')[]} */
	let rowFlightSets = $state(['set1', 'set1', 'set1']);

	$effect(() => {
		/** @type {ReturnType<typeof setTimeout>[]} */
		const timeouts = [];
		/** @param {number} index */
		const flipRow = (index) => {
			rowFlightSets = rowFlightSets.map((set, i) =>
				i === index ? (set === 'set1' ? 'set2' : 'set1') : set
			);
		};
		const interval = setInterval(() => {
			timeouts.push(setTimeout(() => flipRow(0), 0));
			timeouts.push(setTimeout(() => flipRow(1), 4000));
			timeouts.push(setTimeout(() => flipRow(2), 8000));
		}, 12000);
		return () => {
			clearInterval(interval);
			for (const timeout of timeouts) clearTimeout(timeout);
		};
	});

	/** @param {number} rowIndex */
	const getFlightForRow = (rowIndex) => flightSets[rowFlightSets[rowIndex]][rowIndex];

	/**
	 * @param {string} timeString
	 * @returns {{ hour: string, minute: string }}
	 */
	const formatTime = (timeString) => {
		if (!timeString) return { hour: '--', minute: '--' };
		const date = new Date(timeString);
		const [hour, minute] = date
			.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
			.split(':');
		return { hour, minute };
	};

	/** @param {string} code */
	const getAirportName = (code) => {
		/** @type {Record<string, string>} */
		const airportNames = {
			NRT: 'Tokyo Narita',
			ICN: 'Seoul Incheon',
			KIX: 'Osaka Kansai',
			HKG: 'Hong Kong',
			BKK: 'Bangkok',
			SIN: 'Singapore',
			KUL: 'Kuala Lumpur',
			MNL: 'Manila',
			HAN: 'Hanoi',
			HND: 'Tokyo HND',
			PUS: 'Busan',
			NGO: 'Nagoya',
			OKA: 'Okinawa',
			FOC: 'Fuzhou',
			NGB: 'Ningbo',
			CGO: 'Zhengzhou',
			SDJ: 'Sendai',
			OIT: 'Oita',
			OKJ: 'Okayama',
			BKI: 'Kota Kinabalu',
			IST: 'Istanbul',
			LAX: 'Los Angeles',
			JFK: 'New York JFK',
			CDG: 'Paris CDG',
			AMS: 'Amsterdam',
			LHR: 'London Heathrow'
		};
		return airportNames[code] || code;
	};

	/** @param {string} remark */
	const getStatusId = (remark) => {
		if (remark.includes('準時') || remark.includes('ON TIME')) return 'ontime';
		if (remark.includes('時間更改') || remark.includes('SCHEDULE CHANGE'))
			return 'schedule_change';
		if (remark.includes('延遲') || remark.includes('DELAY')) return 'delay';
		if (remark.includes('取消') || remark.includes('CANCELLED')) return 'cancelled';
		if (remark.includes('出發') || remark.includes('DEPARTED')) return 'departed';
		if (remark.includes('登機') || remark.includes('BOARDING')) return 'boarding';
		return 'boarding';
	};

	// The flight status flaps: the original demo's bilingual statuses (its
	// `default` face duplicated BOARDING, so the remark fallback above
	// returns 'boarding' directly).

	/** @returns {LongFlapEntry[]} */
	const getStatusFlaps = () => [
		{
			id: 'ontime',
			content: flapContent(
				'<div class="w-full text-left text-[15px] font-bold text-[#22c55e]">準時 ON TIME</div>'
			)
		},
		{
			id: 'schedule_change',
			content: flapContent(
				'<div class="w-full text-left text-[12px] font-bold text-[#f59e0b]">時間更改<br/>SCHEDULE CHANGE</div>'
			)
		},
		{
			id: 'delay',
			content: flapContent(
				'<div class="w-full text-left text-[15px] font-bold text-[red]">延遲 DELAY</div>'
			)
		},
		{
			id: 'cancelled',
			content: flapContent(
				'<div class="w-full text-left text-[15px] font-bold text-[#ef4444]">取消 CANCELLED</div>'
			)
		},
		{
			id: 'departed',
			content: flapContent(
				'<div class="w-full text-left text-[15px] font-bold text-[#6b7280]">出發 DEPARTED</div>'
			)
		},
		{
			id: 'boarding',
			content: flapContent(
				'<div class="w-full text-left text-[15px] font-bold text-[#3b82f6]">登機中 BOARDING</div>'
			)
		}
	];

	const rows = $derived(
		[0, 1, 2].map((rowIndex) => {
			const flight = getFlightForRow(rowIndex);
			return {
				rowIndex,
				flight,
				statusId: getStatusId(flight.DepartureRemark),
				departureTime: formatTime(
					flight.EstimatedDepartureTime || flight.ScheduleDepartureTime
				)
			};
		})
	);

	// Sound toggle: sound is opt-in per component and browsers require a user
	// gesture before audio can play, so the demo starts muted.
	let soundOn = $state(false);
</script>

<DemoSection>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
		<h2 class="flex items-center gap-2 text-2xl font-bold text-[#2d3748]">Flight Board</h2>
		<SoundToggle bind:soundOn />
	</div>
	<div class="my-4 overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5">
		<SplitFlapSoundGroup>
			<div
				class="grid min-w-[940px] grid-cols-[200px_80px_300px_100px_160px] gap-5 bg-[#1a1a1a] p-2.5 text-[14px] font-bold text-white"
			>
				<div>Flight</div>
				<div>Gate</div>
				<div>Destination</div>
				<div>Time</div>
				<div>Status</div>
			</div>

			{#each rows as { rowIndex, flight, statusId, departureTime } (rowIndex)}
				<div
					class="grid min-w-[940px] grid-cols-[200px_80px_300px_100px_160px] gap-5 border-l-4 border-[#3b82f6] px-2.5 py-[15px] {rowIndex %
						2 ===
					0
						? 'bg-[#2a2a2a]'
						: 'bg-[#1f1f1f]'}"
				>
					<div>
						<SplitFlap
							value={flight.AirlineID + flight.FlightNumber}
							chars={Presets.ALPHANUM}
							length={6}
							size="medium"
							theme="dark"
							sound={soundOn}
						/>
					</div>
					<div>
						<SplitFlap
							value={flight.Gate.trim() || '---'}
							chars={Presets.ALPHANUM}
							length={3}
							size="medium"
							theme="dark"
							align="left"
							sound={soundOn}
						/>
					</div>
					<div>
						<SplitFlap
							value={getAirportName(flight.ArrivalAirportID)}
							chars={Presets.ALPHANUM}
							length={9}
							size="medium"
							theme="dark"
							sound={soundOn}
						/>
					</div>
					<div class="flex items-center gap-1">
						<SplitFlap
							value={departureTime.hour}
							chars={Presets.NUM}
							length={2}
							size="medium"
							theme="dark"
							sound={soundOn}
						/>
						<span class="text-[20px] font-bold text-white">:</span>
						<SplitFlap
							value={departureTime.minute}
							chars={Presets.NUM}
							length={2}
							size="medium"
							theme="dark"
							sound={soundOn}
						/>
					</div>
					<div>
						<LongFlap
							flaps={getStatusFlaps()}
							displayId={statusId}
							digitWidth={150}
							digitHeight={35}
							timing={30}
							size="xlarge"
							theme="dark"
							sound={soundOn}
						/>
					</div>
				</div>
			{/each}
		</SplitFlapSoundGroup>
	</div>
</DemoSection>
