import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { CiSearch } from "react-icons/ci";
import { Form, Label, Input } from "@/components/atoms";

export const SearchBar = ({ isActive, onToggle }) => {
	const [query, setQuery] = useState("");
	const navigate = useNavigate();
	const wrapperRef = useRef(null);
	const inputRef = useRef(null);

	useEffect(() => {
		if (isActive) {
			inputRef.current?.focus();
		}
	}, [isActive]);

	useEffect(() => {
		if (!isActive) return;

		const handleClickOutside = (e) => {
			if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
				onToggle();
			}
		};

		const handleEscape = (e) => {
			if (e.key === "Escape") {
				onToggle();
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleEscape);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isActive, onToggle]);

	const handleSubmit = (e) => {
		e.preventDefault();
		const q = query.trim();
		if (q.length < 2) return;
		navigate(`/catalog?search=${encodeURIComponent(q)}`);
		setQuery("");
		onToggle();
	};

	return (
		<div
			ref={wrapperRef}
			className={`search-wrapper ${isActive ? "active" : ""}`}
		>
			<Form className="input-holder" role="search" onSubmit={handleSubmit}>
				<Label ledId="search" label="بحث عن العطور" />
				<Input
					ref={inputRef}
					type="text"
					placeholder="ابحث عما تريد..."
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					id="search"
				/>
			</Form>

			<button
				type="button"
				className="search-wrapper__btn"
				onClick={onToggle}
			>
				<CiSearch className="icon" aria-hidden="true" aria-label="بحث" />
			</button>

			{isActive && query.trim().length >= 2 && (
				<span className="search-tooltip">اضغط Enter للبحث</span>
			)}
		</div>
	);
};
