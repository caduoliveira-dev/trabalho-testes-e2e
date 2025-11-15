import { Request, Response } from "express";
import { AuthService } from "../../../application/services/auth.service";
import { LoginRequestDTO, RegisterRequestDTO } from "../dtos/auth.dtos";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  async register(
    req: Request<unknown, unknown, RegisterRequestDTO>,
    res: Response
  ): Promise<Response> {
    const user = await this.authService.register(req.body);
    return res.status(201).json({
      message: "Usuário registrado com sucesso.",
      user,
    });
  }

  async login(
    req: Request<unknown, unknown, LoginRequestDTO>,
    res: Response
  ): Promise<Response> {
    const user = await this.authService.login(req.body);
    return res.status(200).json({
      message: "Login realizado com sucesso.",
      user,
    });
  }
}
