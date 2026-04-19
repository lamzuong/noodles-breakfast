export type AboutValue = {
  icon: string;
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
};

export type AboutPage = {
  headingVi: string;
  headingEn: string;
  subtitleVi: string;
  subtitleEn: string;
  paragraphsVi: string[];
  paragraphsEn: string[];
  valuesHeadingVi: string;
  valuesHeadingEn: string;
  values: AboutValue[];
  heroImageUrl: string;
};
