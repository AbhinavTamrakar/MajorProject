--
-- PostgreSQL database dump
--

\restrict ZpAp8ScGHo8mmSGHmp4Dq9dBM6CZZYxZd15frsBx05nGYEiEiFo1MjFxs06QGnK

-- Dumped from database version 17.7 (Debian 17.7-0+deb13u1)
-- Dumped by pg_dump version 17.7 (Debian 17.7-0+deb13u1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: cart_items; Type: TABLE; Schema: public; Owner: trending
--

CREATE TABLE public.cart_items (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    session_id text NOT NULL,
    product_id uuid,
    quantity integer DEFAULT 1 NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.cart_items OWNER TO trending;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: trending
--

CREATE TABLE public.categories (
    id text NOT NULL,
    name text NOT NULL,
    description text,
    image_url text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.categories OWNER TO trending;

--
-- Name: products; Type: TABLE; Schema: public; Owner: trending
--

CREATE TABLE public.products (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    description text,
    price numeric(10,2) NOT NULL,
    discount_price numeric(10,2),
    category_id text,
    image_url text,
    stock integer DEFAULT 0,
    rating numeric(3,2) DEFAULT 0,
    specs jsonb,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.products OWNER TO trending;

--
-- Data for Name: cart_items; Type: TABLE DATA; Schema: public; Owner: trending
--

COPY public.cart_items (id, session_id, product_id, quantity, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: trending
--

COPY public.categories (id, name, description, image_url, created_at, updated_at) FROM stdin;
mobile-phones	Mobile Phones	Smartphones and mobile devices	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
laptops	Laptops	Laptop computers and notebooks	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
earbuds	Earbuds	Wireless earbuds and headphones	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
tablets	Tablets	Tablet computers	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
speakers	Speakers	Bluetooth and portable speakers	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
smartwatches	Smartwatches	Smart wearable devices	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
pc-build	PC Build	Custom PC builds	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
pc-components	PC Components	Computer components and parts	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
monitor	Monitor	Computer monitors and displays	\N	2026-05-29 05:52:52.627399+00	2026-05-29 05:52:52.627399+00
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: trending
--

COPY public.products (id, name, description, price, discount_price, category_id, image_url, stock, rating, specs, created_at, updated_at) FROM stdin;
5426674c-600c-4e00-8571-e4cf7db83c3a	Nothing Phone 2	This is Phone (2) by Nothing, with its gently curved pillow-glass back, elevated textures, new dark grey colourway and extra segmented Glyphs, it is our proudest design story so far. A premium experience from the moment you hold it in your hands. Our Smartphone Camera not only has a bigger and better front sensor, the camera's internal software upgraded entirely. With advanced new algorithms that make photos and videos more dynamically accurate than ever. With Advance HDR, the phone camera captures 8 frames of data with different levels of exposure, it selects the best details in each frame and fuses a final image that captures the most true-to-life result. Works with Night Mode to reduce noise and deliver clear-as-day shots at any hour. The upgraded 50 MP main + 50 MP ultra-wide camera with smart tuning effects to make Phone (2) a front-runner. Including a new Motion Capture 2.0 algorithm, which uses AI technology to accurately detect moving subjects in real-time. And 2X Super-Res Zoom that can preserve any scene’s finest details. Camera Video, Clear as crystal, steady as a rock. Create moving masterpieces in 4K 60fps on the main rear camera. For high-action scenes, turn on Action Mode. Works alongside in-built dual stabilisation for sensationally smooth results when you’re on the move. Or make yourself the star and film front-on in 1080P at 60fps. Smartphone Display, Phone (2) has a 6.7” OLED display with 1600 nit peak pixel brightness. With LTPO, Phone (2) can intuitively adapt its 120 Hz refresh rate to preserve power when you're not on your phone. A killer display that doesn’t murder battery life. At 4,700 mAh, Phone (2) houses our longest lasting battery yet. Charge fully in just 55 minutes. Compatible with 15W Qi wireless charging. Phone (2) also doubles as a 5W wireless charger so you can power accessories like Ear (2) on-the-go.\n	75000.00	50000.00	mobile-phones	https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fthf.bing.com%2Fth%2Fid%2FOIP.Dvyz4hRfyAKEPnnfPveWmAHaHa%3Fcb%3Dthfc1falcon%26pid%3DApi&f=1&ipt=48306c3626dc5699a9178a5e8d4ea1c3a30c4368d0a996a083498dfc329cbf51&ipo=images	10	5.00	{"RAM": "8/12GB", "Storage": "128/256GB"}	2026-05-29 05:55:02.801461+00	2026-05-30 05:12:17.62895+00
\.


--
-- Name: cart_items cart_items_pkey; Type: CONSTRAINT; Schema: public; Owner: trending
--

ALTER TABLE ONLY public.cart_items
    ADD CONSTRAINT cart_items_pkey PRIMARY KEY (id);


--
-- Name: cart_items cart_items_session_id_product_id_key; Type: CONSTRAINT; Schema: public; Owner: trending
--

ALTER TABLE ONLY public.cart_items
    ADD CONSTRAINT cart_items_session_id_product_id_key UNIQUE (session_id, product_id);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: trending
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: trending
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: products products_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: trending
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id) ON DELETE SET NULL;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: pg_database_owner
--

GRANT ALL ON SCHEMA public TO trending;


--
-- PostgreSQL database dump complete
--

\unrestrict ZpAp8ScGHo8mmSGHmp4Dq9dBM6CZZYxZd15frsBx05nGYEiEiFo1MjFxs06QGnK

