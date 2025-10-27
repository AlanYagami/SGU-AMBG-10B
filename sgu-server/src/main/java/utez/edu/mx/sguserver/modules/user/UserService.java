package utez.edu.mx.sguserver.modules.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import utez.edu.mx.sguserver.utils.APIResponse;

import java.sql.SQLException;
import java.util.List;

@Service
public class UserService {

    @Autowired
    private UseerRepository userRepository;

    // Obtener todos los usuarios
    @Transactional(readOnly = true)
    public APIResponse findAll() {
        List<User> list = userRepository.findAll();
        return new APIResponse("Usuarios obtenidos exitosamente", list, false, HttpStatus.OK);
    }

    // Obtener usuario por ID
    @Transactional(readOnly = true)
    public APIResponse findById(Long id) {
        return userRepository.findById(id)
                .map(user -> new APIResponse("Usuario encontrado", user, false, HttpStatus.OK))
                .orElseGet(() -> new APIResponse("Usuario no encontrado", true, HttpStatus.NOT_FOUND));
    }

    // Guardar un nuevo usuario
    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse save(User payload) {
        try {
            userRepository.save(payload);
            return new APIResponse("Usuario registrado exitosamente", false, HttpStatus.CREATED);
        } catch (Exception e) {
            return new APIResponse("Error al registrar el usuario: " + e.getMessage(), true, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // Actualizar un usuario existente
    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse update(User payload) {
        // Verificar si el usuario existe
        User existingUser = userRepository.findById(payload.getId())
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado"));

        payload.setId(existingUser.getId());

        try {
            userRepository.save(payload);
            return new APIResponse("Usuario actualizado correctamente", false, HttpStatus.OK);
        } catch (Exception e) {
            return new APIResponse("Error al actualizar el usuario: " + e.getMessage(), true, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // Eliminar un usuario por ID
    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse delete(User payload) {
        // Verificar si el usuario existe
        if (userRepository.findById(payload.getId()).isEmpty()){
            return new APIResponse("Usuario no encontrado", true, HttpStatus.NOT_FOUND);
        } else {
            try {
                userRepository.deleteById(payload.getId());
                return new APIResponse("Usuario eliminado correctamente", false, HttpStatus.OK);
            } catch (Exception e) {
                return new APIResponse("Error al eliminar el usuario: " + e.getMessage(), true, HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }
}
