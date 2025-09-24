<script>
	import '../app.css';
	import { env } from '$env/dynamic/public';
	import { logger } from '$lib/logger.js';

	const LOGGER_ENABLED = env.PUBLIC_LOGGER_ENABLED;

	logger.config.setEnabled(LOGGER_ENABLED === 'true');

	let { children } = $props();
</script>

{@render children()}

<!-- 
Resources:

# Look into implementation.
https://chiaki.uk/react-split-flap/
https://www.npmjs.com/package/react-split-flap

https://jaykayess.com/react-split-flap-effect/
https://github.com/jayKayEss/react-split-flap-effect

# Good css tutorial
https://github.com/danakun/split-flap-tutorial?tab=readme-ov-file

# Cool portfolio
https://danakun.github.io/portfolio/
https://terminalfolio.framer.website/

# Interesting comments
https://www.reddit.com/r/webdev/comments/1m441nl/new_web_component_that_mimics_a_split_flap_board/

# Good sounds?
https://www.reddit.com/r/3Dprinting/comments/1jeub4g/i_designed_a_split_flap_display_fully_3d_printed/
https://www.reddit.com/r/3Dprinting/comments/o4boxk/i_designed_my_own_splitflap_display/
https://www.reddit.com/r/EngineeringPorn/comments/redc4g/biggest_splitflap_display_108_characters_4320/

https://youtube.com/shorts/_FNxMeMZE2s?si=Kw9x_zTOd6pi_9Ci

# Sound effects
https://freesound.org/people/ngruber/sounds/261244/
https://freesound.org/search/?q=split+flap+&f=&s=Automatic+by+relevance&si_tags=0&si_name=0&si_description=0&si_packname=0&si_sound_id=0&si_username=0&d0=0&d1=*&ig=0&r=0&g=1&dp=0&cm=0&mm=0

npm package: deployment
https://www.youtube.com/watch?v=_TymiadmPrc	
https://blog.robino.dev/posts/svelte-component-library

bra tutorial om hur man kan flippa ett kort.
https://github.com/tailwindlabs/tailwindcss/discussions/14084

# cool design
https://www.youtube.com/watch?v=qmWQSMQ176s


https://www.telerik.com/blogs/card-flip-tailwind
https://play.tailwindcss.com/OiUyEm3Qsw

https://www.youtube.com/watch?v=4idltSNufRo

https://codepen.io/branlok/pen/qBQEGJy (not good)
https://dev.to/maxime1992/rxjs-advanced-challenge-to-build-a-reactive-split-flap-display-1ej

https://fx.hot.page/split-flap/source
 https://fx.hot.page/split-flap




https://medium.com/free-code-camp/how-to-build-a-flip-timer-in-react-native-e208e54baf58
https://github.com/robonyong/react-split-flap-display

https://www.cssscript.com/demo/split-flap-ticker-board/
https://www.cssscript.com/split-flap-ticker-board/





https://www.youtube.com/watch?v=t2oWCffvTmw


https://www.behance.net/search/projects/aviation%20website#
https://github.com/topics/split-flap-display
https://svelte.dev/playground/dbdad7821bff445ab806fa608a6aac9f?version=5.38.7#H4sIAAAAAAAACq1ZC3PbNhL-K6hyTpyeQYqWZTuy5NaPyyTX5NqJfY9OlLkBSZBETAIcAJSsevTfuwAfImXJTjqahKG42F18u9gXmYceJxntjXpXRIbobcpyhOFGVBIAQfUOehFLqeqNPj_09CI3nIYA9EruIs8dNaOpNjSfKLqJHgiuKdegpjdWgWS5Pp_yqWZZLqRGD2gmAuKjJYqkyNArx7XP10QT56t6dWZYW-wNuoa9oVQ7rkRSqlFUr77nIb1HE9S3y38boSAtKDzb3T532b44LCMxrTkJV3Mqt_LOhQw7e6pEzI1HL0lwB1IRSRXossvgC6WRFnGc0htgq1j2X6PJ-brcD-3nZoNSQy7pzB5aLftg1_Xmre0Si9D-ujcm4I_XtexUP3KWNdhJKY91gr1K0RJR0LpVCk9Qw2luyy5yTu_1bpB3wT1lRv_bkP-9jVxX2MfuKmb5OCOM2-gd_4AhVT5c3Ly7uvh0jTAuqSGbQWARpSbTXgT5hH1xP-2dl0o3rmLGOZXTXrkwsmSmJw9tfyzPa8TjVfw_mABeonpl9Qc9lAG7ea2jdxOHW6N1AW5pVf2rtvvy37e3v_7rpmM1C8EoX3Ns0n1lsl9oLXhjNZFSzDGwgcGCj4KUBXeThzqal-cvX5wO3xyejd1Srra7o2sl182jlZc6RqKf0LT3joUUXVi3wM4joBiphrKsTX5i26dNqMO6MuGoa0LtwbFbBpC2zuRjpRcptRyGXgdmyFSeksUIihe9rwLS_MQhkzTQDHZFgUiLjFeLJGUxh6ihmYIVqLVUVisZkTHjWIt8hLzhXkVNKIsTDZR-f5acdZLU_RHdJhSZMEQQncicJkCD8oeRgtoGsmjOQp1AVQxRqQjqGZonRNMZsC1EgeaEawf9l6KEzCgiYUhDK-hDpQSWXIqcSr0wciHNTFmQIA0spNzA7s60ommEYkEVEoVGIqp03IPbUSLMZvsSxGELUKdy4xr4DdXCYAgFf6UtEis2uEY0ioAF_egaO506_2qn-xAqsRQFDyGCUyFHCEBxlRMJ_qz8Zg0foaN-P79fc-WgooH_rDZrKXg4v0dKpCxEL8IwPKs2n-oWYHsMRhiB7KfSHp0w9Y2GLMu8tOcGQqvzggdOqXW9QLlQzARO6V4JTPb8jNFImdxY80pZlWrf1NIjJGlKDOiuQ8CADaFVkzSkBrYhuhac1sGVYvs7EjJDfedItRkMEdtEGZm2p6icUTwIz7rGXwswCKJCsj-MB9IyhsDgJnshTTtWMl2b12wD9gkNkfj7vnfaD2n8upsbL-ryVgtW5h-24iGHaGc8Ng6Ao68bz6aM_loo6GwLXI1HIwSxFlDsUz2nlLfNq0zYGqjgdZXuHw8P0PHeAUTn3uuNYLwVykpwnkDNqEmFVIaWC9YcUWN5iWBEygzbCsTAGPYBxhBwHA73Gv9BE7WVDqZBEw29kZbQuw62TJXrE113ttywumXCpPd2ZDQjmemVZ2u0skuuU9eGrk77h8eNLdwmVNXzVs3QzpBr7ZBlMVIymFTNm6TQ6etu7a61irrpbt7TeL-ZGmCTgJIUl6o2DQ_j5PC83mnswkN7h04ngmT67XurheU5QE4H3ePqQXyohYX-ruqB59S_Y9pqjEyCzJhiPkuZhnRKGPQWbivnDYmIZE2BfYq94gCYKiGhmI8QNnXaXAO4_LSet1fl5ca4p-WO7V7Ynh22A3Tyb7XTN5aIVvlscvPnO7qIJOSGguo8gyi4hQy7ScU8XTQFTsBrVjvnUXcyd7rxU4sRDiFc1_01zc5AISiZc_Oe-GiCWHlre8i0I-R7bX9q4tng92MPZsq3XdeviFXH7pTEJowi2B0r9ofp0s4Apo31zvRcy1gVgW8smyfDpnxn5B4_zpHdOatBaarSw2rPOgtPqz2_u4C33-C7xXttpVW4qxJcviSWnwQm6LPZvm62MFKZwf0qkUwBTgUzA6XT3kG5bB1t1hOtczVy3SJPBQmdObtjGQ0ZcYSMXfOUmyc3EJmZPF2dFJnvhm7ouf8Dpf83SqGzxO7RKfRL3KE5OY-nPeuSgw3IJGXwHmneJ3aCyXO90L0VDFyC7T_EuCUUOC_StAXxKZZnEM8lJTrZEd7ADbyNeEMaCDPgP4O5zfYM7phFencnf-weHw_xXJIcGLDRjb0W1s2LzyBUXMwzwncH8sg9Hg5xpbaNrkttwZryL2dld3ddtC29YMlit_cV_I8sSGgKRfxXn2TEWlFxPDIEygGVHJpHlcxOWAR35ooF9JXMZYX7UzGx3HuDi73Dt_AXykUWw1aCO_YLo_2GZoZ7ZUSAAUbqU7jZf7IKC9ThFF4EIUC-5vHLaOK95CLyJ54x14JbHmy15zdSpOhjADOR5nSxc3v4kaPCNAh5BR8KqoIbgWsGl4TrRhchE_hSMsIJvjSdH78lmSgUvoQkBCfgm-sPJyfeSX9wcjrEHiY-PfT_gq0fwUjG0YcCGrBEv8ALAPqndHZkc2NyTHUoyRy0q5XR5mhLm-CsElFQOC0McLDn_QVDPpEFukqIBN_sGj1zlIYTcABzISv8-dzXhyZ_vhPmRRFKukDvaO4Xku88tpiTMxjE4golvOHGDFSY-BqExuG--RXYx8gfBMHAPxqevBmeHHrHxIuOTof-4XDgv4mGW4_A3lvF4uLq9v1_3t_-jt5f_-PixpJW_ytgHz8SHSTI2mc-L3jm68wABQmUdfO5JkLGOW1W87yZ0yopWTMhzeeiGYFpFFzLeF6UHz1UDgWg_gJkVWVGqwltQ7EquqPJF3giLIX4DHsj-zF5-SeMW1hv7hgAAA


https://www.google.com/search?q=cubic-bezier+for+split+flip+display&client=firefox-b-d&sca_esv=cb1e697b99ad7555&sxsrf=AE3TifNcAmbwEjQt8fyR7yp8BSO4BGCGzA%3A1757622979454&ei=wzLDaKurG8Sm1fIPstyQqA0&ved=0ahUKEwjrmNvqx9GPAxVEU1UIHTIuBNUQ4dUDCBA&uact=5&oq=cubic-bezier+for+split+flip+display&gs_lp=Egxnd3Mtd2l6LXNlcnAiI2N1YmljLWJlemllciBmb3Igc3BsaXQgZmxpcCBkaXNwbGF5MgoQABiwAxjWBBhHMgoQABiwAxjWBBhHMgoQABiwAxjWBBhHMgoQABiwAxjWBBhHMgoQABiwAxjWBBhHMgoQABiwAxjWBBhHMgoQABiwAxjWBBhHMgoQABiwAxjWBBhHSPQBUABYAHABeAGQAQCYAQCgAQCqAQC4AQPIAQCYAgGgAgaYAwDiAwUSATEgQIgGAZAGCJIHATGgBwCyBwC4BwDCBwMyLTHIBwQ&sclient=gws-wiz-serp

https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe77d7ce6-af6d-4add-8ee7-5bbbf2298963_4000x3000.jpeg
https://codesandbox.io/examples/package/react-split-flap-effect

-->
