package com.construction.erp.service;

import com.construction.erp.dto.DocumentDTO;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface DocumentService {
    DocumentDTO uploadDocument(MultipartFile file, Long projectId);
    List<DocumentDTO> getAllDocuments();
    List<DocumentDTO> getDocumentsByProjectId(Long projectId);
    Resource getFileAsResource(String fileName);
    void deleteDocument(Long id);
}
