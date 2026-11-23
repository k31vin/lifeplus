--
-- PostgreSQL database dump
--

-- Dumped from database version 16.16
-- Dumped by pg_dump version 16.15 (Ubuntu 16.15-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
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
-- Name: courses; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.courses (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    slug text NOT NULL,
    title text NOT NULL,
    short_description text NOT NULL,
    category text NOT NULL,
    level text NOT NULL,
    duration_label text NOT NULL,
    price_label text NOT NULL,
    notes jsonb NOT NULL,
    sections jsonb NOT NULL,
    related_service_slugs jsonb NOT NULL,
    quiz_title text,
    quiz_seconds integer,
    sort_order integer NOT NULL
);
ALTER TABLE ONLY public.courses ALTER COLUMN id SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN slug SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN title SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN short_description SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN category SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN level SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN duration_label SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN price_label SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN notes SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN sections SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN related_service_slugs SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN quiz_title SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN quiz_seconds SET (pg_attver=26847128);
ALTER TABLE ONLY public.courses ALTER COLUMN sort_order SET (pg_attver=26847128);


--
-- Name: enquiries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.enquiries (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    type text NOT NULL,
    source text DEFAULT 'website'::text NOT NULL,
    status text DEFAULT 'new'::text NOT NULL,
    name text NOT NULL,
    email text NOT NULL,
    phone text NOT NULL,
    organisation text,
    subject text,
    message text,
    service_slug text,
    course_slug text,
    course_title text,
    participant_count integer,
    preferred_dates text,
    preferred_location text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT enquiries_status_check CHECK ((status = ANY (ARRAY['new'::text, 'in_review'::text, 'closed'::text]))),
    CONSTRAINT enquiries_type_check CHECK ((type = ANY (ARRAY['contact'::text, 'quotation'::text, 'registration'::text])))
);
ALTER TABLE ONLY public.enquiries ALTER COLUMN id SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN type SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN source SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN status SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN name SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN email SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN phone SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN organisation SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN subject SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN message SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN service_slug SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN course_slug SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN course_title SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN participant_count SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN preferred_dates SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN preferred_location SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN created_at SET (pg_attver=26965096);
ALTER TABLE ONLY public.enquiries ALTER COLUMN updated_at SET (pg_attver=26965096);


--
-- Name: reviews; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.reviews (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    course_slug text NOT NULL,
    author_name text NOT NULL,
    rating integer NOT NULL,
    body text,
    published_label text NOT NULL
);
ALTER TABLE ONLY public.reviews ALTER COLUMN id SET (pg_attver=27017296);
ALTER TABLE ONLY public.reviews ALTER COLUMN course_slug SET (pg_attver=27017296);
ALTER TABLE ONLY public.reviews ALTER COLUMN author_name SET (pg_attver=27017296);
ALTER TABLE ONLY public.reviews ALTER COLUMN rating SET (pg_attver=27017296);
ALTER TABLE ONLY public.reviews ALTER COLUMN body SET (pg_attver=27017296);
ALTER TABLE ONLY public.reviews ALTER COLUMN published_label SET (pg_attver=27017296);


--
-- Name: services; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.services (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    slug text NOT NULL,
    title text NOT NULL,
    summary text NOT NULL,
    paragraphs jsonb NOT NULL,
    includes jsonb NOT NULL,
    related_course_slugs jsonb NOT NULL,
    sort_order integer NOT NULL
);
ALTER TABLE ONLY public.services ALTER COLUMN id SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN slug SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN title SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN summary SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN paragraphs SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN includes SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN related_course_slugs SET (pg_attver=27039648);
ALTER TABLE ONLY public.services ALTER COLUMN sort_order SET (pg_attver=27039648);


--
-- Name: courses courses_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_pkey PRIMARY KEY (id);


--
-- Name: courses courses_slug_unique; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_slug_unique UNIQUE (slug);


--
-- Name: enquiries enquiries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.enquiries
    ADD CONSTRAINT enquiries_pkey PRIMARY KEY (id);


--
-- Name: reviews reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_pkey PRIMARY KEY (id);


--
-- Name: services services_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_pkey PRIMARY KEY (id);


--
-- Name: services services_slug_unique; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_slug_unique UNIQUE (slug);


--
-- Name: enquiries_source_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX enquiries_source_idx ON public.enquiries USING btree (source);


--
-- Name: enquiries_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX enquiries_status_idx ON public.enquiries USING btree (status);


--
-- Name: enquiries_type_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX enquiries_type_created_at_idx ON public.enquiries USING btree (type, created_at);


--
-- Name: reviews reviews_course_slug_courses_slug_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_course_slug_courses_slug_fk FOREIGN KEY (course_slug) REFERENCES public.courses(slug) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

