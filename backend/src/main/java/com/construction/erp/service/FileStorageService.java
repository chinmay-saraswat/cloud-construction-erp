package com.construction.erp.service;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {
    /**
     * Stores file and returns a unique file identifier (or key)
     */
    String storeFile(MultipartFile file);

    /**
     * Loads a file as a Resource
     */
    Resource loadFileAsResource(String fileName);

    /**
     * Deletes a file from the storage system
     */
    void deleteFile(String fileName);
}
