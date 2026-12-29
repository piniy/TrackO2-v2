import { Diffusion } from "@/features/course/activities";
import { CoreLessonPage, coreLessonMetadata } from "@/features/lesson/core-lesson-page";
import { TaskTypeLesson } from "@/features/lesson/lessons/task-type";

export const generateMetadata = () => coreLessonMetadata("tugas");

export default function Page() {
  return (
    <CoreLessonPage id="tugas">
      <TaskTypeLesson diffusion={<Diffusion />} />
    </CoreLessonPage>
  );
}
