# Design Guidelines: Professional Resume Website for Saksham

## Design Approach

**Selected Approach**: Hybrid - Professional Portfolio with ATS Optimization

This resume website draws inspiration from clean, modern portfolio sites (like those of top designers on Behance/Dribbble) while maintaining strict ATS-friendly structure. The design prioritizes:
- Scannable hierarchy for both humans and ATS systems
- Professional credibility through clean typography and structured layouts
- Single-page architecture with smooth, logical content flow
- Clear information architecture that highlights technical expertise

## Typography System

**Font Selection**:
- Primary: Inter (Google Fonts) - Modern, highly readable, professional
- Secondary: Space Grotesk (Google Fonts) - For section headings, adds subtle personality while maintaining professionalism

**Typography Hierarchy**:
- Name/Hero Title: 48px (mobile: 32px) - Space Grotesk, font-weight 700
- Section Headings: 32px (mobile: 24px) - Space Grotesk, font-weight 600
- Job Titles/Project Names: 20px - Inter, font-weight 600
- Body Text: 16px - Inter, font-weight 400, line-height 1.6
- Metadata (dates, locations): 14px - Inter, font-weight 400, opacity 70%
- Contact Info: 14px - Inter, font-weight 500

## Layout System

**Container Structure**:
- Maximum width: 1200px (max-w-6xl)
- Content width for text-heavy sections: 900px (max-w-4xl)
- Consistent horizontal padding: px-6 (mobile), px-12 (tablet), px-16 (desktop)

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 20**
- Section spacing: py-16 (mobile), py-20 (desktop)
- Component spacing: gap-8 for grids, gap-6 for lists
- Internal component padding: p-6 for cards
- Element margins: mb-4 for paragraphs, mb-8 for section breaks

**Grid System**:
- Skills section: 3-column grid (lg), 2-column (md), 1-column (mobile)
- Projects section: 3-column cards (lg), 2-column (md), 1-column (mobile)
- Education timeline: 2-column layout (desktop), 1-column (mobile)

## Section-by-Section Layout

**1. Header/Navigation**
- Sticky header with smooth scroll navigation
- Logo/Name on left, navigation links on right
- Links: About, Experience, Projects, Education, Contact
- Download Resume button (primary CTA styling)
- Height: h-20, backdrop blur effect

**2. Hero Section**
- Two-column layout (60/40 split on desktop)
- Left: Professional photo (400x400px, rounded-2xl), subtle shadow
- Right: Name, title, contact information, LinkedIn button
- Contact info in horizontal pill badges with icons (email, phone, location)
- Height: min-h-screen with vertical centering
- Photo should have professional border treatment

**3. Summary Section**
- Centered, max-width prose (max-w-3xl)
- Lead paragraph style: slightly larger text (18px)
- Highlight key qualifications with subtle emphasis (not bold, but strategic line breaks)

**4. Skills Section**
- Section title centered
- Skills organized in category cards (Technical Skills, ML/AI, Soft Skills, Tools)
- Each category: card with title + skill tags
- Skill tags: inline-flex, rounded-full pills with proper padding (px-4 py-2)
- Grid: 3 columns desktop, 2 tablet, 1 mobile

**5. Experience Section**
- Timeline layout with vertical line connector (subtle, positioned left)
- Each position: card layout with clear hierarchy
  - Company name + role title (prominent)
  - Date range + location (metadata style)
  - Responsibilities as bulleted list with proper spacing (space-y-2)
  - "Current" badge for active positions
- Alternating left-alignment for visual interest
- Cards with subtle elevation

**6. Projects Section**
- 3-column card grid (responsive to 1 column mobile)
- Each project card:
  - Project title (bold, prominent)
  - Description paragraph (2-3 lines)
  - Tech stack badges (similar to skills pills but smaller)
  - "View Project" link or button
- Cards have consistent height, proper padding (p-6)
- Hover state with subtle lift effect

**7. Education Section**
- Reverse chronological timeline
- Each entry: Institution name, degree, CGPA/percentage, dates
- Clean two-column layout (degree info left, metadata right) on desktop
- Vertical stack on mobile
- Visual separators between entries

**8. Languages Section**
- Simple horizontal list with separators
- Centered, clean presentation
- Language names with proficiency indicators

**9. Footer**
- Professional contact information repeat
- Social links (LinkedIn, GitHub if applicable)
- Download resume button (secondary treatment)
- Copyright notice
- Padding: py-12

## Component Library

**Buttons**:
- Primary CTA: Solid background, rounded-lg, px-6 py-3, medium font-weight
- Secondary: Outline style, same dimensions
- Icon buttons: Circular or square with icon, p-3
- All buttons: Smooth transitions on hover

**Cards**:
- Rounded corners: rounded-xl
- Padding: p-6 (standard), p-8 (featured)
- Subtle border and shadow for depth
- Hover state: slight scale (1.02) and shadow increase

**Badges/Pills**:
- Skill tags: rounded-full, px-4 py-2, text-sm
- Status badges (Current): rounded-full, px-3 py-1, text-xs, uppercase
- Icon integration: leading icon with gap-2

**Links**:
- Underline on hover
- Smooth transition (150ms)
- Maintains accessibility with clear focus states

## Images

**Hero Section Image**:
- Professional headshot photo provided (photo_1761936488801.jpg)
- Placement: Left side of hero section (desktop), above content (mobile)
- Treatment: Rounded corners (rounded-2xl), professional border/shadow
- Size: 400x400px optimal, responsive scaling
- Alt text: "Saksham - Data Scientist specializing in AI and Machine Learning"

**Background Elements**:
- Subtle gradient overlay on hero section
- Optional: Abstract geometric pattern (very subtle, low opacity) in background
- No distracting imagery that competes with content

## Accessibility & ATS Optimization

- Semantic HTML5 structure (header, nav, main, section, footer)
- Proper heading hierarchy (single h1, proper h2/h3 nesting)
- Skip to content link for keyboard navigation
- ARIA labels for navigation and interactive elements
- Sufficient contrast ratios (minimum 4.5:1 for body text)
- Focus indicators visible on all interactive elements
- Downloadable PDF maintains ATS-friendly format

## Interactions & Animations

**Minimal Animation Philosophy**:
- Smooth scroll behavior for navigation
- Fade-in on scroll for section reveals (subtle, 200ms)
- Hover states: scale, shadow, opacity changes (150ms transitions)
- No excessive parallax or scroll-jacking
- Card hover: transform scale(1.02), shadow increase

**Navigation**:
- Active section highlight in nav
- Smooth scrolling with offset for sticky header
- Mobile: hamburger menu with slide-in panel

## Responsive Behavior

**Breakpoints**:
- Mobile: base (< 768px)
- Tablet: md (768px - 1024px)
- Desktop: lg (> 1024px)

**Key Adaptations**:
- Hero: Stack vertically on mobile (photo above text)
- Navigation: Hamburger menu below 768px
- Multi-column grids: Collapse to single column on mobile
- Typography: Scale down heading sizes appropriately
- Spacing: Reduce section padding on mobile (py-12 instead of py-20)