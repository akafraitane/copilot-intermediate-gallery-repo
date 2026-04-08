# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Footer component** (`src/components/ui/layout/Footer.tsx`): New `Footer` component featuring:
  - Dynamic copyright notice with the current year
  - Legal navigation links: Privacy Policy, Terms of Service, and Cookie Policy
  - Responsive layout (stacked on mobile, side-by-side on desktop)
  - Dark mode support via Tailwind CSS utility classes

- **Footer exports**: The `Footer` component is now exported through:
  - `src/components/ui/layout/index.ts` – layout barrel export
  - `src/components/ui/index.ts` – top-level UI barrel export

- **Footer integration** (`src/app/layout.tsx`): The `Footer` component is rendered at the bottom of every page by replacing the placeholder comment in the root layout.

- **Mock photo data entries** (`src/lib/mock-photo-data.ts`): Five new photo entries added to `mockPhotos` (IDs 10–14):
  | ID | Title | Photographer |
  |----|-------|--------------|
  | 10 | Autumn Forest Path | Rachel Green |
  | 11 | Coastal Cliffs at Dawn | Omar Khalil |
  | 12 | City Rooftop Sunrise | Maya Patel |
  | 13 | Historic Bridge Silhouette | Chen Li |
  | 14 | Golden Meadow | Carlos Rivera |
