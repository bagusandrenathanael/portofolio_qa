import type { CharacterAsset, CharacterPose } from "@/types/portfolio";

/**
 * Registry karakter anime presenter berbasis pose.
 * Menggunakan 8 aset karakter anime existing secara proporsional.
 * Jika di masa depan ditambahkan ilustrasi pose baru, cukup perbarui path `src` di sini.
 */
export const CHARACTER_PRESENTER_POSES: Record<CharacterPose, CharacterAsset> = {
  introducing: {
    pose: "introducing",
    label: "Introducing",
    src: "/assets/storybook/characters/01_hero_character.png",
    alt: "Karakter anime presenter memperkenalkan perusahaan dan konteks sistem",
  },
  pointing: {
    pose: "pointing",
    label: "Pointing",
    src: "/assets/storybook/characters/04_experience_team.png",
    alt: "Karakter anime presenter menunjuk dan menjelaskan aplikasi atau website",
  },
  explaining: {
    pose: "explaining",
    label: "Explaining",
    src: "/assets/storybook/characters/06_project_documentation.png",
    alt: "Karakter anime presenter menjelaskan ruang lingkup pekerjaan dan dokumentasi",
  },
  thinking: {
    pose: "thinking",
    label: "Thinking",
    src: "/assets/storybook/characters/02_about_education.png",
    alt: "Karakter anime presenter menganalisis tantangan teknis dan validasi data",
  },
  working: {
    pose: "working",
    label: "Working",
    src: "/assets/storybook/characters/05_qa_testing.png",
    alt: "Karakter anime QA Engineer melakukan pengujian aplikasi dan inspeksi defect",
  },
  success: {
    pose: "success",
    label: "Success",
    src: "/assets/storybook/characters/07_next_chapter.png",
    alt: "Karakter anime presenter merangkum hasil verifikasi dan pembelajaran profesional",
  },
};

export function getPresenterCharacter(pose: CharacterPose): CharacterAsset {
  return CHARACTER_PRESENTER_POSES[pose];
}
