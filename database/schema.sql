-- ============================================================================
-- PraktikaX Database Schema - MySQL
-- All Form Tables - Exact Form Fields Only
-- ============================================================================

-- ============================================================================
-- TABLE 1: Contact Form (Component)
-- ============================================================================
-- Source: src/components/Contact.jsx
-- Fields: name, email, message, role

CREATE TABLE contact_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    role ENUM('Student', 'Partner', 'Other') DEFAULT NULL,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 2: Contact Page Form
-- ============================================================================
-- Source: src/pages/ContactPage.jsx
-- Fields: name, email, message

CREATE TABLE contact_page_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 3: Career Mentorship Form
-- ============================================================================
-- Source: src/pages/CareerMentorship.jsx
-- Fields: fullName, email, phone, preferredMentor, experience,
--         sessionFrequency, goals

CREATE TABLE career_mentorship_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    preferred_mentor VARCHAR(255) NOT NULL,
    experience VARCHAR(100) NOT NULL,
    session_frequency ENUM('Weekly', 'Bi-weekly', 'Monthly', 'One-time') NOT NULL,
    goals TEXT,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 4: Bootcamp Application Form
-- ============================================================================
-- Source: src/pages/BootChamps.jsx
-- Fields: fullName, email, phone, education, track, availability,
--         experience, portfolio, motivation

CREATE TABLE bootcamp_application_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    education VARCHAR(100) NOT NULL,
    track VARCHAR(100) NOT NULL,
    availability VARCHAR(100) NOT NULL,
    experience TEXT,
    portfolio VARCHAR(500),
    motivation TEXT,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 5: Workshops/Masterclasses Request Form
-- ============================================================================
-- Source: src/pages/WorkShops.jsx
-- Fields: organizationName, contactName, email, phone, workshopType,
--         participantCount, preferredFormat, focusAreas, objectives, timeline

CREATE TABLE workshop_request_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    organization_name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    workshop_type VARCHAR(100) NOT NULL,
    participant_count VARCHAR(50) NOT NULL,
    preferred_format VARCHAR(100) NOT NULL,
    focus_areas TEXT NOT NULL,
    objectives TEXT NOT NULL,
    timeline VARCHAR(255) NOT NULL,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 6: Co-Hosted Programs Inquiry Form
-- ============================================================================
-- Source: src/pages/CoHostedPrograms.jsx
-- Fields: institutionName, institutionType, studentCount, contactPerson,
--         email, phone, objectives, timeline, specificChallenges

CREATE TABLE cohosted_program_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    institution_name VARCHAR(255) NOT NULL,
    institution_type VARCHAR(100) NOT NULL,
    student_count VARCHAR(50) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    objectives TEXT NOT NULL,
    timeline VARCHAR(100) NOT NULL,
    specific_challenges TEXT,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 7: Industrial Courses Integration Form
-- ============================================================================
-- Source: src/pages/IndustrialCourses.jsx
-- Fields: institutionName, department, institutionType, studentCount,
--         contactPerson, email, phone, integrationGoals, preferredTimeline,
--         specificRequirements

CREATE TABLE industrial_course_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    institution_name VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    institution_type VARCHAR(100) NOT NULL,
    student_count VARCHAR(50) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    integration_goals TEXT NOT NULL,
    preferred_timeline VARCHAR(100) NOT NULL,
    specific_requirements TEXT,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 8: Industry Internship Registration Form
-- ============================================================================
-- Source: src/pages/IndustryInternship.jsx
-- Fields: fullName, email, phone, university, major, trackDomain,
--         trackSpecific, skills, experience, customPreferences, startDate

CREATE TABLE industry_internship_form (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    university VARCHAR(255) NOT NULL,
    major VARCHAR(255) NOT NULL,
    track_domain ENUM('Technology', 'Business', 'Marketing', 'Finance') NOT NULL,
    track_specific VARCHAR(255) NOT NULL,
    skills TEXT,
    experience TEXT,
    custom_preferences TEXT,
    start_date DATE NOT NULL,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- SAMPLE QUERIES
-- ============================================================================

-- Get all contact form submissions
-- SELECT * FROM contact_form ORDER BY submission_date DESC;

-- Get all contact page submissions
-- SELECT * FROM contact_page_form ORDER BY submission_date DESC;

-- Get all career mentorship applications
-- SELECT * FROM career_mentorship_form ORDER BY submission_date DESC;

-- Get all bootcamp applications
-- SELECT * FROM bootcamp_application_form ORDER BY submission_date DESC;

-- Get all workshop requests
-- SELECT * FROM workshop_request_form ORDER BY submission_date DESC;

-- Get all co-hosted program inquiries
-- SELECT * FROM cohosted_program_form ORDER BY submission_date DESC;

-- Get all industrial course inquiries
-- SELECT * FROM industrial_course_form ORDER BY submission_date DESC;

-- Get all industry internship registrations
-- SELECT * FROM industry_internship_form ORDER BY submission_date DESC;

-- Count submissions by table
-- SELECT 'contact_form' as form, COUNT(*) as count FROM contact_form
-- UNION ALL
-- SELECT 'contact_page_form', COUNT(*) FROM contact_page_form
-- UNION ALL
-- SELECT 'career_mentorship_form', COUNT(*) FROM career_mentorship_form
-- UNION ALL
-- SELECT 'bootcamp_application_form', COUNT(*) FROM bootcamp_application_form
-- UNION ALL
-- SELECT 'workshop_request_form', COUNT(*) FROM workshop_request_form
-- UNION ALL
-- SELECT 'cohosted_program_form', COUNT(*) FROM cohosted_program_form
-- UNION ALL
-- SELECT 'industrial_course_form', COUNT(*) FROM industrial_course_form
-- UNION ALL
-- SELECT 'industry_internship_form', COUNT(*) FROM industry_internship_form;
