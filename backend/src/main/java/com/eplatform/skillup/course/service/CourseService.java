package com.eplatform.skillup.course.service;

import com.eplatform.skillup.course.dto.CourseRequest;
import com.eplatform.skillup.course.dto.CourseResponse;
import com.eplatform.skillup.course.entity.Course;
import com.eplatform.skillup.course.enums.CourseFormat;
import com.eplatform.skillup.course.repository.CourseRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    /*
     * Filesystem directories
     */
    private static final String IMAGE_BASE_DIR = "public/images";
    private static final String VIDEO_BASE_DIR = "public/videos";

    /*
     * Browser URLs
     */
    private static final String IMAGE_URL_BASE = "/images";
    private static final String VIDEO_URL_BASE = "/videos";

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // =========================
    // CREATE COURSE
    // =========================

    public CourseResponse createCourse(
            CourseRequest request,
            MultipartFile thumbnail,
            MultipartFile demoVideo
    ) {

        validateFile(thumbnail, "Thumbnail");
        validateFile(demoVideo, "Demo video");

        Course course = new Course();

        updateCourseFields(course, request);

        String courseFolder = sanitizeFileName(request.getTitle());

        try {

            String imagePath =saveFile(
                    thumbnail,
                    IMAGE_BASE_DIR,
                    IMAGE_URL_BASE,
                    courseFolder
            );

            String videoPath =saveFile(
                    demoVideo,
                    VIDEO_BASE_DIR,
                    VIDEO_URL_BASE,
                    courseFolder
            );

            /*
             * Store PUBLIC URLs in database
             */
            course.setImage(imagePath);
            course.setDemoVideo(videoPath);

            Course savedCourse = courseRepository.save(course);

            return toResponse(savedCourse);

        } catch (IOException e) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Failed to upload course files",
                    e
            );
        }
    }

    // =========================
    // GET ALL COURSES
    // =========================

    public List<CourseResponse> getAllCourses() {

        return courseRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // =========================
    // GET COURSE BY ID
    // =========================

    public CourseResponse getCourseById(UUID id) {

        return toResponse(findCourse(id));
    }

    // =========================
    // UPDATE COURSE
    // =========================

    public CourseResponse updateCourse(
            UUID id,
            CourseRequest request,
            MultipartFile thumbnail,
            MultipartFile demoVideo
    ) {

        Course course = findCourse(id);

        String oldTitle = course.getTitle();
        String newTitle = request.getTitle();

        try {

            /*
             * Update normal fields
             */
            updateCourseFields(course, request);

            /*
             * If title changed, move existing files.
             */
            if (oldTitle != null
                    && newTitle != null
                    && !oldTitle.equals(newTitle)) {

                moveCourseFilesToNewFolder(
                        course,
                        newTitle
                );
            }

            /*
             * Replace thumbnail
             */
            if (hasFile(thumbnail)) {

                deletePublicFile(
                        course.getImage(),
                        IMAGE_BASE_DIR
                );

                String imagePath = saveFile(
                        thumbnail,
                        IMAGE_BASE_DIR,
                        IMAGE_URL_BASE,
                        sanitizeFileName(newTitle)
                );

                course.setImage(imagePath);
            }

            /*
             * Replace demo video
             */
            if (hasFile(demoVideo)) {

                deletePublicFile(
                        course.getDemoVideo(),
                        VIDEO_BASE_DIR
                );

                String videoPath = saveFile(
                        demoVideo,
                        VIDEO_BASE_DIR,
                        VIDEO_URL_BASE,
                        sanitizeFileName(newTitle)
                );

                course.setDemoVideo(videoPath);
            }

            Course updatedCourse = courseRepository.save(course);

            return toResponse(updatedCourse);

        } catch (IOException e) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Failed to update course files",
                    e
            );
        }
    }

    // =========================
    // DELETE COURSE
    // =========================

    public void deleteCourse(UUID id) {

        Course course = findCourse(id);

        /*
         * Delete actual files from disk.
         */
        deletePublicFile(
                course.getImage(),
                IMAGE_BASE_DIR
        );

        deletePublicFile(
                course.getDemoVideo(),
                VIDEO_BASE_DIR
        );

        courseRepository.delete(course);
    }

    // =========================
    // FIND COURSE
    // =========================

    private Course findCourse(UUID id) {

        return courseRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Course not found"
                        )
                );
    }

    // =========================
    // UPDATE COURSE FIELDS
    // =========================

    private void updateCourseFields(
            Course course,
            CourseRequest request
    ) {

        course.setTitle(request.getTitle());
        course.setCategory(request.getCategory());
        course.setDescription(request.getDescription());
        course.setLevel(request.getLevel());
        course.setDuration(request.getDuration());
        CourseFormat updatedFormat = CourseFormat.from(request.getFormat());
        course.setFormat(updatedFormat.name());
        if (course.getInstructorFormat() != null) {
            CourseFormat instructorFormat = CourseFormat.from(course.getInstructorFormat());
            if ((instructorFormat == CourseFormat.BOTH && updatedFormat != CourseFormat.BOTH)
                    || !updatedFormat.supports(instructorFormat)) {
                course.setInstructorFormat(updatedFormat.name());
            }
        }
        course.setPrice(request.getPrice());
        course.setTechnologies(request.getTechnologies());
        course.setFeatures(request.getFeatures());
        course.setAvailability(request.getAvailability());
        course.setMentorShip(request.getMentorShip());
        course.setCareerSupport(request.getCareerSupport());
    }

    // =========================
    // SAVE FILE
    // =========================

    private String saveFile(
            MultipartFile file,
            String baseDirectory,
            String urlBase,
            String courseFolder
    ) throws IOException {

        /*
         * Actual filesystem location:
         *
         * public/images/my-course
         */
        Path uploadDirectory = Paths.get(
                baseDirectory,
                courseFolder
        );

        Files.createDirectories(uploadDirectory);

        String originalFilename = file.getOriginalFilename();

        if (originalFilename == null
                || originalFilename.isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid file name"
            );
        }

        String cleanFileName =
                sanitizeFileName(originalFilename);

        /*
         * UUID prevents filename collisions.
         */
        String fileName =
                UUID.randomUUID()
                        + "_"
                        + cleanFileName;

        Path destination =
                uploadDirectory.resolve(fileName);

        try (InputStream inputStream =
                     file.getInputStream()) {

            Files.copy(
                    inputStream,
                    destination,
                    StandardCopyOption.REPLACE_EXISTING
            );
        }

        /*
         * IMPORTANT:
         *
         * Do NOT return destination.toString()
         *
         * Windows would return:
         *
         * public\images\my-course\file.jpg
         *
         * Instead return a browser URL:
         *
         * /images/my-course/file.jpg
         */
        return urlBase
                + "/"
                + courseFolder
                + "/"
                + fileName;
    }

    // =========================
    // VALIDATE FILE
    // =========================

    private void validateFile(
            MultipartFile file,
            String fileType
    ) {

        if (file == null || file.isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    fileType + " is required"
            );
        }
    }

    // =========================
    // CHECK FILE
    // =========================

    private boolean hasFile(MultipartFile file) {

        return file != null && !file.isEmpty();
    }

    // =========================
    // DELETE PUBLIC FILE
    // =========================

    private void deletePublicFile(
            String publicUrl,
            String baseDirectory
    ) {

        if (publicUrl == null || publicUrl.isBlank()) {
            return;
        }

        try {

            /*
             * Convert:
             *
             * /images/course/file.jpg
             *
             * to:
             *
             * public/images/course/file.jpg
             */
            String relativePath = publicUrl
                    .replaceFirst("^/(images|videos)/", "");

            Path filePath = Paths.get(
                    baseDirectory,
                    relativePath
            );

            Files.deleteIfExists(filePath);

            /*
             * Delete course directory if empty.
             */
            Path parentDirectory =
                    filePath.getParent();

            if (parentDirectory != null
                    && Files.exists(parentDirectory)
                    && isDirectoryEmpty(parentDirectory)) {

                Files.deleteIfExists(parentDirectory);
            }

        } catch (IOException e) {

            System.err.println(
                    "Failed to delete file: "
                            + publicUrl
            );
        }
    }

    // =========================
    // CHECK DIRECTORY EMPTY
    // =========================

    private boolean isDirectoryEmpty(
            Path directory
    ) throws IOException {

        try (var files = Files.list(directory)) {

            return files.findFirst().isEmpty();
        }
    }

    // =========================
    // MOVE COURSE FILES
    // =========================

    private void moveCourseFilesToNewFolder(
            Course course,
            String newTitle
    ) throws IOException {

        String newFolderName =
                sanitizeFileName(newTitle);

        /*
         * Move thumbnail
         */
        if (course.getImage() != null
                && !course.getImage().isBlank()) {

            String newImagePath =
                    moveFileToFolder(
                            course.getImage(),
                            IMAGE_BASE_DIR,
                            IMAGE_URL_BASE,
                            newFolderName
                    );

            course.setImage(newImagePath);
        }

        /*
         * Move demo video
         */
        if (course.getDemoVideo() != null
                && !course.getDemoVideo().isBlank()) {

            String newVideoPath =
                    moveFileToFolder(
                            course.getDemoVideo(),
                            VIDEO_BASE_DIR,
                            VIDEO_URL_BASE,
                            newFolderName
                    );

            course.setDemoVideo(newVideoPath);
        }
    }

    // =========================
    // MOVE FILE
    // =========================

    private String moveFileToFolder(
            String oldPublicUrl,
            String baseDirectory,
            String urlBase,
            String newFolderName
    ) throws IOException {

        /*
         * Convert public URL to filesystem path.
         */
        String relativePath = oldPublicUrl
                .replaceFirst("^/(images|videos)/", "");

        Path oldPath = Paths.get(
                baseDirectory,
                relativePath
        );

        if (!Files.exists(oldPath)) {
            return oldPublicUrl;
        }

        /*
         * New directory
         */
        Path newDirectory = Paths.get(
                baseDirectory,
                newFolderName
        );

        Files.createDirectories(newDirectory);

        /*
         * Keep original UUID filename.
         */
        Path newPath = newDirectory.resolve(
                oldPath.getFileName()
        );

        Files.move(
                oldPath,
                newPath,
                StandardCopyOption.REPLACE_EXISTING
        );

        /*
         * Delete old directory if empty.
         */
        Path oldDirectory =
                oldPath.getParent();

        if (oldDirectory != null
                && Files.exists(oldDirectory)
                && isDirectoryEmpty(oldDirectory)) {

            Files.deleteIfExists(oldDirectory);
        }

        /*
         * Return browser URL.
         */
        return urlBase
                + "/"
                + newFolderName
                + "/"
                + newPath.getFileName();
    }

    // =========================
    // SANITIZE FILE NAME
    // =========================

    private String sanitizeFileName(String name) {

        if (name == null || name.isBlank()) {
            return "course";
        }

        return name
                .trim()
                .replaceAll(
                        "[^a-zA-Z0-9._-]",
                        "_"
                );
    }

    // =========================
    // ENTITY -> RESPONSE
    // =========================

    private CourseResponse toResponse(Course course) {

        return new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getCategory(),
                course.getDescription(),
                course.getImage(),
                course.getLevel(),
                course.getDuration(),
                course.getFormat(),
                course.getInstructorFormat(),
                course.getPrice(),
                course.getTechnologies(),
                course.getFeatures(),
                course.getDemoVideo(),
                course.getCreatedAt(),
                course.getUpdatedAt()
        );
    }
}
