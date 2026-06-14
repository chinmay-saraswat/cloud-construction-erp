package com.construction.erp.service;

import com.construction.erp.dto.ProjectCreateDTO;
import com.construction.erp.dto.ProjectDTO;
import java.util.List;

public interface ProjectService {
    ProjectDTO createProject(ProjectCreateDTO projectCreateDTO);
    List<ProjectDTO> getAllProjects();
    ProjectDTO getProjectById(Long id);
    void deleteProject(Long id);
}
