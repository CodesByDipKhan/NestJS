import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
  private courses: any[] = [];
  private idCounter = 1;

  getAllCourses() {
    return { message: 'All courses fetched successfully', data: this.courses };
  }

  getCourseById(id: string) {
    const course = this.courses.find(c => c.id === parseInt(id));
    if (!course) throw new NotFoundException(`Course with ID ${id} not found`);
    return { message: 'Course fetched successfully', data: course };
  }

  createCourse(dto: CreateCourseDto) {
    const newCourse = { id: this.idCounter++, ...dto };
    this.courses.push(newCourse);
    return { message: 'Course created successfully', data: newCourse };
  }

  updateCourse(id: string, dto: UpdateCourseDto) {
    const index = this.courses.findIndex(c => c.id === parseInt(id));
    if (index === -1) throw new NotFoundException(`Course with ID ${id} not found`);
    this.courses[index] = { id: parseInt(id), ...dto };
    return { message: 'Course updated successfully', data: this.courses[index] };
  }

  patchCourse(id: string, dto: UpdateCourseDto) {
    const index = this.courses.findIndex(c => c.id === parseInt(id));
    if (index === -1) throw new NotFoundException(`Course with ID ${id} not found`);
    this.courses[index] = { ...this.courses[index], ...dto };
    return { message: 'Course patched successfully', data: this.courses[index] };
  }

  deleteCourse(id: string) {
    const index = this.courses.findIndex(c => c.id === parseInt(id));
    if (index === -1) throw new NotFoundException(`Course with ID ${id} not found`);
    this.courses.splice(index, 1);
    return { message: 'Course deleted successfully', id };
  }

  uploadCourseMaterial(id: string, file: Express.Multer.File) {
    const course = this.courses.find(c => c.id === parseInt(id));
    if (!course) throw new NotFoundException(`Course with ID ${id} not found`);
    return {
      message: 'Material uploaded successfully',
      courseId: id,
      filename: file.filename,
      path: file.path,
    };
  }
}