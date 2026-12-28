import { CoreLessonPage, coreLessonMetadata } from "@/features/lesson/core-lesson-page";
import { ModelSizeLesson } from "@/features/lesson/lessons/model-size";

export const generateMetadata = () => coreLessonMetadata("prompt");

export default function Page() {
  return (
    <CoreLessonPage id="prompt">
      <ModelSizeLesson />
    </CoreLessonPage>
  );
}
