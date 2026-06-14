package com.construction.erp.service.impl;

import com.construction.erp.dto.DocumentDTO;
import com.construction.erp.exception.ResourceNotFoundException;
import com.construction.erp.model.Document;
import com.construction.erp.model.Project;
import com.construction.erp.repository.DocumentRepository;
import com.construction.erp.repository.ProjectRepository;
import com.construction.erp.service.DocumentService;
import com.construction.erp.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;
    private final ProjectRepository projectRepository;
    private final FileStorageService fileStorageService;

    @Override
    @Transactional
    public DocumentDTO uploadDocument(MultipartFile file, Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        // Store file in physical storage
        String uniqueFileName = fileStorageService.storeFile(file);

        // Build file URL (relative API path)
        String fileUrl = "/api/documents/download/" + uniqueFileName;

        // Extract content type or default
        String fileType = file.getContentType();
        if (fileType == null || fileType.isEmpty()) {
            fileType = "application/octet-stream";
        }

        Document document = Document.builder()
                .fileName(uniqueFileName)
                .fileType(fileType)
                .fileUrl(fileUrl)
                .project(project)
                .build();

        Document savedDoc = documentRepository.save(document);
        return mapToDTO(savedDoc);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DocumentDTO> getAllDocuments() {
        return documentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DocumentDTO> getDocumentsByProjectId(Long projectId) {
        // Verify project exists first
        if (!projectRepository.existsById(projectId)) {
            throw new ResourceNotFoundException("Project not found with id: " + projectId);
        }
        return documentRepository.findByProjectId(projectId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public Resource getFileAsResource(String fileName) {
        return fileStorageService.loadFileAsResource(fileName);
    }

    @Override
    @Transactional
    public void deleteDocument(Long id) {
        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        // Delete physical file
        fileStorageService.deleteFile(document.getFileName());

        // Delete record from DB
        documentRepository.delete(document);
    }

    private DocumentDTO mapToDTO(Document doc) {
        return DocumentDTO.builder()
                .id(doc.getId())
                .fileName(doc.getFileName())
                .fileType(doc.getFileType())
                .fileUrl(doc.getFileUrl())
                .uploadedAt(doc.getUploadedAt())
                .projectId(doc.getProject().getId())
                .build();
    }
}
