package com.construction.erp.service.impl;

import com.construction.erp.dto.DocumentDTO;
import com.construction.erp.dto.ProjectCreateDTO;
import com.construction.erp.dto.ProjectDTO;
import com.construction.erp.exception.ResourceNotFoundException;
import com.construction.erp.model.Document;
import com.construction.erp.model.Project;
import com.construction.erp.repository.ProjectRepository;
import com.construction.erp.service.FileStorageService;
import com.construction.erp.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final FileStorageService fileStorageService;

    @Override
    @Transactional
    public ProjectDTO createProject(ProjectCreateDTO projectCreateDTO) {
        Project project = Project.builder()
                .name(projectCreateDTO.getName())
                .description(projectCreateDTO.getDescription())
                .build();
        Project savedProject = projectRepository.save(project);
        return mapToDTO(savedProject);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectDTO> getAllProjects() {
        return projectRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectDTO getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        return mapToDTO(project);
    }

    @Override
    @Transactional
    public void deleteProject(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));

        // Delete all associated files from storage first
        if (project.getDocuments() != null) {
            for (Document document : project.getDocuments()) {
                fileStorageService.deleteFile(document.getFileName());
            }
        }

        projectRepository.delete(project);
    }

    private ProjectDTO mapToDTO(Project project) {
        List<DocumentDTO> documentDTOs = null;
        if (project.getDocuments() != null) {
            documentDTOs = project.getDocuments().stream()
                    .map(doc -> DocumentDTO.builder()
                            .id(doc.getId())
                            .fileName(doc.getFileName())
                            .fileType(doc.getFileType())
                            .fileUrl(doc.getFileUrl())
                            .uploadedAt(doc.getUploadedAt())
                            .projectId(project.getId())
                            .build())
                    .collect(Collectors.toList());
        }

        return ProjectDTO.builder()
                .id(project.getId())
                .name(project.getName())
                .description(project.getDescription())
                .createdAt(project.getCreatedAt())
                .documents(documentDTOs)
                .build();
    }
}
